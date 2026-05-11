import Book from "../models/bookModel.js";
import upload from "../Middleware/upload.js";
// GET all books
export const getBooks = async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET single book
export const getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// CREATE book (Admin)
export const createBook = async (req, res) => {
    try {
        const book = new Book({
            ...req.body,
            image: `/uploads/${req.file.filename}`,
        });
        const savedBook = await book.save();
        res.status(201).json(savedBook);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE book (Admin)
export const updateBook = async (req, res) => {
    try {

        if (req.file) {
            req.body.image =
                `/uploads/${req.file.filename}`;
        }

        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true },
        );

        res.json(updatedBook);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE book (Admin)
export const deleteBook = async (req, res) => {
    try {
        await Book.findByIdAndDelete(req.params.id);
        res.json({ message: "Book deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
