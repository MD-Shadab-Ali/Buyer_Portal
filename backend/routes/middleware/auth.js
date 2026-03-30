const jwt = require('jsonwebtoken');
const { findUserById } = require('../../models/db');

const JWT_SECRET = process.env.JWT_SECRET || 'buyer-portal-dev-secret-change-me';

function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

/**
 * Verifies the JWT and ensures the user still exists in the store.
 * Without this check, a valid token would still work after store.json was
 * wiped (until expiry), because claims live only in the token — not in the DB.
 */
function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = findUserById(decoded.sub);
    if (!user) {
      return res.status(401).json({
        error: 'Session no longer valid. Please sign in again.',
      });
    }
    req.user = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session. Please sign in again.' });
  }
}

module.exports = { requireAuth, signToken, JWT_SECRET };
