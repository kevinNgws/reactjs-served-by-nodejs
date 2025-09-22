import express from "express";
import pingRoutes from "../modules/ping/routes/ping.route";

const router = express.Router();

// mount ping routes at /ping
router.use("/ping", pingRoutes);

export default router;
