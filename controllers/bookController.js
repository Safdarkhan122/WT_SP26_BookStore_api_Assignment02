const Book = require('../models/Book');

exports.getBooks = async (req, res) => {
    try {
        const { author, genre, page = 1, limit = 10 } = req.query;

        let filter = {};
        if (author) filter.author = author;
        if (genre) filter.genre = genre;

        const books = await Book.find(filter)
            .skip((page - 1) * limit)
            .limit(Number(limit));

        res.status(200).json(books);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


exports.getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) return res.status(404).json({ message: "Book not found" });

        res.status(200).json(book);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.createBook = async (req, res) => {
    try {
        const { title, author, price } = req.body;

        if (!title || !author || !price) {
            return res.status(400).json({ message: "Required fields missing" });
        }

        const book = await Book.create(req.body);
        res.status(201).json(book);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });

        if (!book) return res.status(404).json({ message: "Book not found" });

        res.status(200).json(book);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) return res.status(404).json({ message: "Book not found" });

        res.status(200).json({ message: "Book deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};