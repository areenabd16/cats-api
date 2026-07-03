import express from "express";
import {
    getCats,
    getCatFact,
    getCat
    
} from "../controllers/cats.controller.js";

const router = express.Router();

router.get("/", getCats);
router.get("/fact", getCatFact);
router.get("/:id", getCat);

export default router;