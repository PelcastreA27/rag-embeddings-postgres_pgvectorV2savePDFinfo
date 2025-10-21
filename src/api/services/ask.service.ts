import { AppDataSource,openaiClient } from "../../data-source";
import { Document } from "../../entity/document.entity";

export class AskService {
  async askQuestion(question: string) {
    // 1 Generar embedding de la pregunta
    const embeddingResponse = await openaiClient.embeddings.create({
      model: "text-embedding-3-small",
      input: question,
    });

    const queryEmbedding = embeddingResponse.data[0].embedding;

    // 2 Buscar los documentos más similares usando cosine similarity
    const documentRepo = AppDataSource.getRepository(Document);
    const similarDocs = await documentRepo.query(
       `
  SELECT id, content, 1 - (embedding <=> $1::vector) AS similarity
  FROM documents
  ORDER BY embedding <=> $1::vector
  LIMIT 3;
  `,
  [`[${queryEmbedding.join(",")}]`]
    );

    // 3️ Combinar los textos relevantes
    const contextText = similarDocs.map((d: any) => d.content).join("\n");

    // 4️ Generar respuesta con OpenAI
    const completion = await openaiClient.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Eres un asistente que responde solo con información basada en los documentos proporcionados.",
        },
        {
          role: "user",
          content: `Pregunta: ${question}\n\nContexto:\n${contextText}`,
        },
      ],
    });

    const answer = completion.choices[0].message.content;

    return {
      question,
      answer
      //contextUsed: similarDocs,
    };
  }
}
