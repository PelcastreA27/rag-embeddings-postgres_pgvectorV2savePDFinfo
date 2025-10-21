import { AppDataSource, openaiClient } from "../../data-source";
import { Embedding } from "../../entity/embedding.entity";


interface EmbeddingResult {
  id: number;
  embeddingPreview: (number | string)[];
}

export async function generateEmbedding(text: string): Promise<EmbeddingResult> {
  // Generar embedding con OpenAI
  const response = await openaiClient.embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  });

  const vector = response.data[0].embedding;

  // Guardar en PostgreSQL
  const repo = AppDataSource.getRepository(Embedding);
  const newEmbedding = repo.create({ text, embedding: vector });
  await repo.save(newEmbedding);

  //  Preparar vista previa
  const preview = vector.slice(0, 5); // primeros 5 valores
  //preview.push("..."); // indica que continúa

  return {
    id: newEmbedding.id,
    embeddingPreview: preview,
  };
}