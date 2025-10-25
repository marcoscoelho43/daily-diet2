/*
  Warnings:

  - You are about to drop the `refeicoes` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "refeicoes";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "Refeicao" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "dataHora" DATETIME NOT NULL,
    "dentroDaDieta" BOOLEAN NOT NULL,
    "usuarioId" INTEGER NOT NULL,
    CONSTRAINT "Refeicao_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
