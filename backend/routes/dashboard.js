const express = require('express');
const { requireAuth } = require('./middleware/auth');
const {
  listProperties,
  listFavouritePropertyIds,
  listFavouriteProperties,
} = require('../models/db');

const router = express.Router();

router.get('/', requireAuth, (req, res) => {
  const userId = req.user.id;
  const favouriteIds = new Set(listFavouritePropertyIds(userId));
  const properties = listProperties().map((p) => ({
    ...p,
    isFavourite: favouriteIds.has(p.id),
  }));

  return res.json({
    user: {
      name: req.user.name,
      role: req.user.role,
      email: req.user.email,
    },
    favourites: listFavouriteProperties(userId),
    properties,
  });
});

module.exports = router;
