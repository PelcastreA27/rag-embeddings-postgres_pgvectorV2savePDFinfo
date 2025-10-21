import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity({ name: "documents" })
export class Document {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "text" })
  content: string;

  // Usamos 'vector' para embeddings si tienes pgvector habilitado
  @Column({ type: "vector", nullable: false, length: 1536 })
  embedding: number[];

  @Column({ type: "varchar", length: 255, nullable: true })
  source?: string; // nombre del PDF o fuente opcional
}
