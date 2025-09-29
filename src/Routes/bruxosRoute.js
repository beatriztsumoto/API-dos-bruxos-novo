import express from "express";
import {  createBruxo, deleteBruxo, getAllBruxos, getBruxosById, updateBruxo } from "../Controllers/bruxoController.js";

const router = express.Router();

router.get("/", getAllBruxos);
router.get("/:id", getBruxosById);
router.post("/", createBruxo);
router.delete("/:id", deleteBruxo);
router.put("/:id", updateBruxo)

export default router;