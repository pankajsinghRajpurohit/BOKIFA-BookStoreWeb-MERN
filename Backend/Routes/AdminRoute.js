import express from "express";

import {
    getDashboardStats,
} from "../Controller/AdminController.js";

const router = express.Router();

router.get(
    "/dashboard",
    getDashboardStats
);

export default router;