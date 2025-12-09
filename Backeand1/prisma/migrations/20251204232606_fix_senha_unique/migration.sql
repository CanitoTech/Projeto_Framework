-- DropIndex
DROP INDEX "Usuario_senha_key";

-- AlterTable
ALTER TABLE "Usuario" ALTER COLUMN "senha" SET DATA TYPE VARCHAR(255);
