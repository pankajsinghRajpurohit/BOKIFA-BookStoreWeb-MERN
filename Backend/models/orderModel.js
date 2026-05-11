import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
        items: [
            {
                product: String,
                title: String,
                price: Number,
                qty: Number,
                image: String,
                format: String,
            },
        ],
        totalAmount: Number,
        paymentStatus: String,
        status: {
            type: String,
            default: "Pending",
        },
    },
    { timestamps: true }
);

export default mongoose.model("Order", orderSchema);