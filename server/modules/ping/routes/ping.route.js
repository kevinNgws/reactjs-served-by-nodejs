import express from "express";
import * as controller from "../controllers/ping.controller";

const router = express.Router();

router.route("/").get((req, res) => {
  controller.ping(req, res);
});

export default router;
