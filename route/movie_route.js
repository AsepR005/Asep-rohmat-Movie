const express = require('express');
const movieController = require('../controllers/movie_controllers');
const router = express.Router();

router.get('/movie', movieController.searcMovie);

module.exports = router