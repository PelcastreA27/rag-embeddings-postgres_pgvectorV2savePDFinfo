import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateDocumentTablevector1760903096619 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
         // 1 Asegurar que la extensión vector esté habilitada en este 
    //await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS vector`);

    // 2️⃣ Crear la tabla documents
    await queryRunner.createTable(
      new Table({
        name: "documents",
        columns: [
          {
            name: "id",
            type: "int",
            isPrimary: true,
            isGenerated: true,
            generationStrategy: "increment",
          },
          {
            name: "content",
            type: "text",
            isNullable: false,
          },
          {
            name: "embedding",
            type: "vector(1536)", // tamaño del embedding de text-embedding-3-small
            isNullable: false,
          },
          {
            name: "source",
            type: "varchar",
            length: "255",
            isNullable: true,
          },
        ],
      }),
      true
    );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable("documents");
    }

}
