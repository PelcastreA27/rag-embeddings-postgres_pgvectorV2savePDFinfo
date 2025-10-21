import { Request, Response } from "express";
import { PdfService } from "../services/pdf.services";

const pdfService = new PdfService();

export class PdfController {
  // Subir y procesar PDF
  async uploadPdf(req: Request, res: Response) {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "Debe subir un archivo PDF." });
      }

      // Llamar al servicio para procesar el PDF
      const result = await pdfService.processPdf(req.file.buffer, req.file.originalname);

      res.json(result);
    } catch (error: any) {
      console.error("Error en PdfController:", error);
      res.status(500).json({
        error: "Ocurrió un error al procesar el PDF.",
        message: error.message,
      });
    }
  }
}
