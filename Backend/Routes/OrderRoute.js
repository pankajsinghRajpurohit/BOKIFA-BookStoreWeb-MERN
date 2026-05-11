import express from "express";
import Order from "../models/orderModel.js";

const router = express.Router();

// CREATE ORDER
router.post("/", async (req, res) => {
    try {
        const order = new Order(req.body);
        const saved = await order.save();
        console.log(saved)
        res.status(201).json(saved);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

//  for my order page
router.get("/my/:userId", async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.params.userId,
        }).sort({ createdAt: -1 });

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/", async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 });
        console.log(orders)
        res.json(orders);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
})

router.put("/:id", async (
    req,
    res
) => {
    try {
        const order = await Order.findById(
            req.params.id
        );

        if (!order) {
            return res.status(404).json({
                message: "Order not found",
            });
        }

        order.status = req.body.status;

        const updatedOrder = await order.save();

        res.json(updatedOrder);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
})

router.delete("/:id", async (
    req,
    res
) => {
    try {
        await Order.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message: "Order deleted successfully",
        });

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

export default router;