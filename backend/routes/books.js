const book = require('../controllers/book');
const express = require('express');
const router = express.Router();

router.get('/', book.getAll);
router.get('/:id', book.getOne);
router.post('/', book.create);
router.put('/:id', book.update);
router.delete('/:id', book.delete);

module.exports = router;