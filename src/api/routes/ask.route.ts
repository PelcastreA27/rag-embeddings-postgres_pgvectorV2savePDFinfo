import { Router } from "express";
import { AskController } from "../controllers/ask.controller";

const router = Router();
const askController = new AskController();

router.post("/chat", (req, res) => askController.ask(req, res));

export default router;
