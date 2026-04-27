import express from "express";
import * as clinicalController from "../controllers/clinical_controller.js";

const router = express.Router();

router.post("/chat", clinicalController.chat);
router.get("/summary/:sessionId", clinicalController.getSummary);
router.get("/clinical-note/:sessionId", clinicalController.getClinicalNote);
router.get("/soap-note/:sessionId", clinicalController.getSOAPNote);

export default router;
