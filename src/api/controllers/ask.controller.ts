import { Request, Response } from "express";
import { AskService } from "../services/ask.service";

const askService = new AskService();

export class AskController {
  async ask(req: Request, res: Response) {
    try {
      const { question } = req.body;

      if (!question) {
        return res.status(400).json({ error: "La pregunta es requerida." });
      }

      const result = await askService.askQuestion(question);
      res.json(result);
    } catch (error) {
      console.error("Error en AskController:", error);
      res.status(500).json({ error: "Error procesando la pregunta." });
    }
  }
}
