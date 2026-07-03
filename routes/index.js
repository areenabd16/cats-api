import express from "express";
import catsRoutes from "./cats.routes.js";

const router = express.Router();

router.use("/cats", catsRoutes);

export default router;
