import dotenv from "dotenv";
dotenv.config();
import express from "express"
import mongoose from "mongoose"
import cors from "cors";
import bookRouter from "./Routes/BookRoute.js"

const app = express();
app.use(express.json());
app.use(cors());

import orderRoutes from "./Routes/OrderRoute.js"
import UserRoutes from "./Routes/UserRouter.js";
import AdminRoute from "./Routes/AdminRoute.js"
import path from "path";
import PaymentRouter from "./Routes/PaymentRoute.js";
app.use("/uploads", express.static("uploads"));
mongoose.connect("mongodb+srv://pmr1515:pmr1515@cluster0.yz8xlvj.mongodb.net/?appName=Cluster0")
    .then(() => console.log("DB connected"))
    .catch(err => console.log(err));

app.use("/api/admin", AdminRoute);
app.use("/api/auth", UserRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/books", bookRouter);

app.use("/api/payment", PaymentRouter);
// app.use("/api/payment", PaymentRouter);

app.listen("3000", () => {
    console.log("port is redy on 3000")
})