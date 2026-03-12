// ============================================================
// controllers/bookController.js — All Book API Logic
// ============================================================

const Book = require('../models/Book');

// ─── POST /books ──────────────────────────────────────────────
// Add a new book
const addBook = async (req, res, next) => {
  try {
    const book = new Book(req.body);
    const savedBook = await book.save();

    res.status(201).json({
      success: true,
      message: 'Book added successfully',
      data: savedBook,
    });
  } catch (err) {
    // Handle duplicate ISBN error
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'A book with this ISBN already exists',
      });
    }
    next(err); // Pass to error handler middleware
  }
};

// ─── GET /books ───────────────────────────────────────────────
// Get all books
const getAllBooks = async (req, res, next) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (err) {
    next(err);
  }
};

// ─── GET /books/:id ───────────────────────────────────────────
// Get a single book by its ID
const getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found',
      });
    }

    res.status(200).json({
      success: true,
      data: book,
    });
  } catch (err) {
    next(err);
  }
};

// ─── PUT /books/:id ───────────────────────────────────────────
// Update a book's details
const updateBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,          // Return the updated document
        runValidators: true, // Run schema validations on update
      }
    );

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Book updated successfully',
      data: book,
    });
  } catch (err) {
    next(err);
  }
};

// ─── DELETE /books/:id ────────────────────────────────────────
// Delete a book record
const deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Book deleted successfully',
      data: book,
    });
  } catch (err) {
    next(err);
  }
};

// ─── GET /books/search?title=xyz&author=abc ───────────────────
// Search books by title or author
const searchBooks = async (req, res, next) => {
  try {
    const { title, author } = req.query;

    if (!title && !author) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a title or author to search',
      });
    }

    // Build search query — case-insensitive partial match
    const searchQuery = {};
    if (title) searchQuery.title = { $regex: title, $options: 'i' };
    if (author) searchQuery.author = { $regex: author, $options: 'i' };

    const books = await Book.find(searchQuery);

    res.status(200).json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
  searchBooks,
};
