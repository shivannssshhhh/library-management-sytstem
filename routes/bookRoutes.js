// ============================================================
// routes/bookRoutes.js — All Book API Routes
// ============================================================

const express = require('express');
const router = express.Router();

const {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
  searchBooks,
} = require('../controllers/bookController');

// IMPORTANT: /search route must come BEFORE /:id
// Otherwise Express will treat "search" as an ID

router.get('/search', searchBooks);   // GET /books/search?title=xyz

router.post('/', addBook);            // POST   /books
router.get('/', getAllBooks);         // GET    /books
router.get('/:id', getBookById);      // GET    /books/:id
router.put('/:id', updateBook);       // PUT    /books/:id
router.delete('/:id', deleteBook);    // DELETE /books/:id

module.exports = router;
