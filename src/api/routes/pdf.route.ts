import { Router } from "express";
import multer from "multer";
import { PdfController } from "../controllers/pdf.controller";

const router = Router();
const upload = multer(); // archivos en memoria
const pdfController = new PdfController();

router.post("/upload-pdf", upload.single("file"), (req, res) =>
  pdfController.uploadPdf(req, res)
);

export default router;
