import express from "express";
import { getBooks, getBookById, createBook, deleteBook, updateBook } from "../Controller/BookController.js";
import upload from "../Middleware/upload.js";
import Book from "../models/bookModel.js";
const BookRouter = express.Router();

// PUBLIC
BookRouter.get("/", getBooks);
BookRouter.get("/:id", getBookById);

// ADMIN
BookRouter.post("/", upload.single("image"), createBook);
BookRouter.put("/:id", upload.single("image"), updateBook);
BookRouter.delete("/:id", deleteBook);

BookRouter.post("/bulk", async (req, res) => {
    try {
        const books = await Book.insertMany(req.body);
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default BookRouter;