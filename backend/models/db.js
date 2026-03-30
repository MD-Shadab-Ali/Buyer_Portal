const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');
const storePath = path.join(dataDir, 'store.json');

const DEFAULT_PROPERTIES = [
  { id: 1, title: 'Sunset Villa', address: 'Baghbazar', price: 'Rs, 10' },
  { id: 2, title: 'Downtown Loft', address: 'New Road', price: 'Rs, 15' },
  { id: 3, title: 'Garden Terrace', address: 'Putalisadak', price: 'Rs, 20' },
  { id: 4, title: 'Harbor View Condo', address: 'Kalimati', price: 'Rs, 25' },
  { id: 5, title: 'Family Bungalow', address: 'Thamel', price: 'Rs, 30' },
];

function emptyStore() {
  return {
    users: [],
    properties: DEFAULT_PROPERTIES.map((p) => ({ ...p })),
    favourites: [],
    nextUserId: 1,
    nextPropertyId: 6,
    nextFavouriteId: 1,
  };
}

function loadStore() {
  if (!fs.existsSync(storePath)) {
    const initial = emptyStore();
    persist(initial);
    return initial;
  }
  try {
    const raw = fs.readFileSync(storePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (
      !Array.isArray(parsed.users) ||
      !Array.isArray(parsed.properties) ||
      !Array.isArray(parsed.favourites)
    ) {
      throw new Error('invalid shape');
    }
    return {
      users: parsed.users,
      properties: parsed.properties,
      favourites: parsed.favourites,
      nextUserId: parsed.nextUserId ?? 1,
      nextPropertyId: parsed.nextPropertyId ?? 1,
      nextFavouriteId: parsed.nextFavouriteId ?? 1,
    };
  } catch {
    const fresh = emptyStore();
    persist(fresh);
    return fresh;
  }
}

function persist(snapshot) {
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(storePath, JSON.stringify(snapshot, null, 2), 'utf8');
}

let data = loadStore();

function touch() {
  persist(data);
}

function findUserByEmail(email) {
  const e = email.trim().toLowerCase();
  return data.users.find((u) => u.email.toLowerCase() === e) || null;
}

function findUserById(id) {
  const u = data.users.find((x) => x.id === id);
  if (!u) return null;
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    role: u.role,
  };
}

function createUser({ email, passwordHash, name, role = 'buyer' }) {
  const user = {
    id: data.nextUserId++,
    email: email.trim().toLowerCase(),
    password_hash: passwordHash,
    name: name.trim(),
    role,
  };
  data.users.push(user);
  touch();
  return findUserById(user.id);
}

function listProperties() {
  return [...data.properties].sort((a, b) => a.id - b.id);
}

function getPropertyById(id) {
  return data.properties.find((p) => p.id === id) || null;
}

function listFavouritePropertyIds(userId) {
  return data.favourites
    .filter((f) => f.user_id === userId)
    .map((f) => f.property_id);
}

function listFavouriteProperties(userId) {
  const ids = new Set(listFavouritePropertyIds(userId));
  return listProperties().filter((p) => ids.has(p.id));
}

function addFavourite(userId, propertyId) {
  const exists = data.favourites.some(
    (f) => f.user_id === userId && f.property_id === propertyId
  );
  if (exists) {
    const err = new Error('duplicate favourite');
    err.code = 'DUPLICATE_FAVOURITE';
    throw err;
  }
  data.favourites.push({
    id: data.nextFavouriteId++,
    user_id: userId,
    property_id: propertyId,
  });
  touch();
}

function removeFavourite(userId, propertyId) {
  const before = data.favourites.length;
  data.favourites = data.favourites.filter(
    (f) => !(f.user_id === userId && f.property_id === propertyId)
  );
  const changed = data.favourites.length !== before;
  if (changed) touch();
  return changed;
}

module.exports = {
  findUserByEmail,
  findUserById,
  createUser,
  listProperties,
  getPropertyById,
  listFavouritePropertyIds,
  listFavouriteProperties,
  addFavourite,
  removeFavourite,
};
