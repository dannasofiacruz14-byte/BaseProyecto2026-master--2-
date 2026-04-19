const express = require("express");
const router = express.Router();
const interactionDao = require("../dao/interaction.dao");

router.get('/', interactionDao.getAll);
router.get('/:id', interactionDao.getById);
router.post('/', interactionDao.create);

module.exports = router;

