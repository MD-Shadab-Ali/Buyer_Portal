const express = require('express');
const { requireAuth } = require('./middleware/auth');
const {
  getPropertyById,
  listFavouriteProperties,
  addFavourite,
  removeFavourite,
} = require('../models/db');

const router = express.Router();

router.get('/', requireAuth, (req, res) => {
  const rows = listFavouriteProperties(req.user.id);
  return res.json({ favourites: rows });
});

router.post('/', requireAuth, (req, res) => {
  const raw = req.body?.propertyId ?? req.body?.property_id;
  const propertyId = Number(raw);

  if (!Number.isInteger(propertyId) || propertyId < 1) {
    return res.status(400).json({ error: 'A valid propertyId is required.' });
  }

  const property = getPropertyById(propertyId);
  if (!property) {
    return res.status(404).json({ error: 'Property not found.' });
  }

  try {
    addFavourite(req.user.id, propertyId);
  } catch (e) {
    if (e.code === 'DUPLICATE_FAVOURITE') {
      return res.status(409).json({ error: 'This property is already in your favourites.' });
    }
    throw e;
  }

  return res.status(201).json({
    message: 'Added to favourites.',
    favourite: property,
  });
});

router.delete('/:propertyId', requireAuth, (req, res) => {
  const propertyId = Number(req.params.propertyId);
  if (!Number.isInteger(propertyId) || propertyId < 1) {
    return res.status(400).json({ error: 'Invalid property id.' });
  }

  const removed = removeFavourite(req.user.id, propertyId);
  if (!removed) {
    return res.status(404).json({ error: 'Favourite not found or already removed.' });
  }

  return res.json({ message: 'Removed from favourites.' });
});

module.exports = router;
