import {AppDataSource, openaiClient } from "../../data-source";
import { Document } from "../../entity/document.entity";
import pdfParse from "../../helper/pdfParser";

export class PdfService {
  async processPdf(fileBuffer: Buffer, source?: string) {
    try {
      // Leer contenido del PDF
      // const pdfData = await pdfParse(fileBuffer);
   const pdfData = await pdfParse(fileBuffer);
    const fullText = pdfData.text;

      // Dividir texto en fragmentos (chunks)
      const chunkSize = 500;
      const chunks: string[] = [];0
      for (let i = 0; i < fullText.length; i += chunkSize) {
        chunks.push(fullText.slice(i, i + chunkSize));
      }

      //  Obtener el repositorio
      const documentRepo = AppDataSource.getRepository(Document);

      //  Procesar cada chunk → generar embedding → guardar en BD
      for (const chunk of chunks) {
        const embeddingResponse = await openaiClient.embeddings.create({
          model: "text-embedding-3-small",
          input: chunk,
        });

        const embedding = embeddingResponse.data[0].embedding;

        const newDoc = documentRepo.create({
          content: chunk,
          embedding,
          source: source || "uploaded_pdf",
        });

        await documentRepo.save(newDoc);
      }

      return {
        message: "PDF procesado y embeddings guardados correctamente.",
        chunks: chunks.length,
      };
    } catch (error) {
      console.error("Error en PdfService:", error);
      throw new Error("No se pudo procesar el PDF.");
    }
  }
}