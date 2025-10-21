import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity("embeddings")
export class Embedding {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  text: string;

  // vector(1536) for text-embedding-3-small
  @Column({
    name: "vector",
    type: "vector",
    length: 1536,
  })
  embedding: number[];
}
