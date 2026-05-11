import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        price: {
            type: Number,
            required: true,
        },

        image: {
            type: String,
            required: true,
        },

        description: {
            type: String,
            default: "",
        },

        category: {
            type: String,
            default: "General",
        },

        tags: [
            {
                type: String,
            },
        ],

        formats: [
            {
                type: String,
            },
        ],

        stock: {
            type: Number,
            default: 0,
        },

        isInStock: {
            type: Boolean,
            default: true,
        },
    },
    { timestamps: true }
);

export default mongoose.model("Book", bookSchema);