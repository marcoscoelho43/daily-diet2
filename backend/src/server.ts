import express from "express";
import cors from "cors";
import router from "./routes"; // importa o router exportado de routes.ts

const app = express();

app.use(cors());
app.use(express.json());
app.use(router); // ✅ router é um middleware válido

const PORT = 3333;

app.listen(PORT, () => {
  console.log(`🚀 API rodando na porta ${PORT}`);
}); 