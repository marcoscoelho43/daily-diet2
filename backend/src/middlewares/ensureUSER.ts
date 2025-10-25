// backend/src/middlewares/ensureUSER.ts
import { Request, Response, NextFunction } from "express";

export function ensureUser(req: Request, res: Response, next: NextFunction) {
  const raw = req.header("x-user-id");      // vem como string
  const userId = Number(raw);               // garante número

  // Log temporário para depurar:
  console.log("x-user-id recebido:", raw, "->", userId);

  if (!userId || Number.isNaN(userId)) {
    return res.status(401).json({ message: "Usuário não autenticado." });
  }

  // anexa no req para usar nas rotas
  (req as any).userId = userId;
  next();
} 
