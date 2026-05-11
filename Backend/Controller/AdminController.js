import Book from "../models/bookModel.js";
import Order from "../models/orderModel.js";
import User from "../models/UserModel.js";

export const getDashboardStats =
    async (req, res) => {
        try {
            // TOTAL BOOKS
            const totalBooks =
                await Book.countDocuments();

            // TOTAL ORDERS
            const totalOrders =
                await Order.countDocuments();

            // TOTAL USERS
            const totalUsers =
                await User.countDocuments();

            // TOTAL REVENUE
            const orders = await Order.find();

            const totalRevenue = orders.reduce(
                (acc, order) =>
                    acc + order.totalAmount,
                0
            );

            res.json({
                totalBooks,
                totalOrders,
                totalUsers,
                totalRevenue,
            });

        } catch (error) {
            res.status(500).json({
                message: error.message,
            });
        }
    };