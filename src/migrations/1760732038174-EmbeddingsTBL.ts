import { MigrationInterface, QueryRunner,Table } from "typeorm";

export class EmbeddingsTBL1760732038174 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
         await queryRunner.createTable(new Table({
            name: "embeddings",
            columns: [
                {
                    name: "id",
                    type: "serial",
                    isPrimary: true
                },
                {
                    name: "text",
                    type: "text",
                    isNullable: false
                },
                {
                    name: "vector",
                    type: "vector", // pgvector type
                    isNullable: false,
                    length: "1536"  // tamaño del embedding de text-embedding-3-small
                },
                {
                    name: "created_at",
                    type: "timestamp",
                    default: "now()"
                }
            ]
        }), true);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
         await queryRunner.dropTable("embeddings");
    }

}
