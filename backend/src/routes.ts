import { Router } from "express";
import { prisma } from "./prisma";
import { ensureUser } from "./middlewares/ensureUSER";

const router = Router();

/**
* Cadastro de usuário
* body: { nome: string, email: string, senha: string }
* retorna: { id, nome }
*/
router.post("/usuarios", async (req, res) => {
  try {
    const { nome, email, senha } = req.body as {
      nome?: string;
      email?: string;
      senha?: string;
    };

    if (!nome || !email || !senha) {
      return res.status(400).json({ message: "Dados obrigatórios ausentes." });
    }

    // email único
    const jaExiste = await prisma.usuario.findUnique({ where: { email } });
    if (jaExiste) {
      return res.status(409).json({ message: "E-mail já cadastrado." });
    }

    const user = await prisma.usuario.create({
      data: { nome, email, senha },
      select: { id: true, nome: true },
    });

    return res.status(201).json(user);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Erro ao cadastrar usuário." });
  }
});

/**
* Login
* body: { email: string, senha: string }
* retorna: { id, nome }
*/
router.post("/login", async (req, res) => {
  try {
    const { email, senha } = req.body as { email?: string; senha?: string };

    if (!email || !senha) {
      return res.status(400).json({ message: "Informe e-mail e senha." });
    }

    const user = await prisma.usuario.findUnique({
      where: { email },
      select: { id: true, nome: true, senha: true },
    });

    if (!user || user.senha !== senha) {
      return res.status(401).json({ message: "Credenciais inválidas." });
    }

    // front guarda id/nome no localStorage e manda x-user-id nos próximos requests
    return res.json({ id: user.id, nome: user.nome });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Erro ao fazer login." });
  }
});

/**
* Lista refeições do usuário logado
* header: x-user-id
*/
router.get("/refeicoes", ensureUser, async (req, res) => {
  try {
    const userId = (req as any).userId as number;

    const refeicoes = await prisma.refeicao.findMany({
      where: { usuarioId: userId },
      orderBy: { dataHora: "desc" },
      select: {
        id: true,
        nome: true,
        descricao: true,
        dataHora: true,
        dentroDaDieta: true,
      },
    });

    return res.json(refeicoes);
  } catch (e) {
    console.error(e);
    return res
      .status(500)
      .json({ message: "Erro ao carregar as refeições." });
  }
});

/**
* Cria refeição
* header: x-user-id
* body: { nome: string, descricao?: string, dataHora: string ISO, dentroDaDieta: boolean }
*/
router.post("/refeicoes", ensureUser, async (req, res) => {
  try {
    const userId = (req as any).userId as number;
    const { nome, descricao, dataHora, dentroDaDieta } = req.body as {
      nome?: string;
      descricao?: string | null;
      dataHora?: string; // ISO
      dentroDaDieta?: boolean;
    };

    if (!nome || !dataHora || typeof dentroDaDieta !== "boolean") {
      return res.status(400).json({ message: "Dados da refeição inválidos." });
    }

    const refeicao = await prisma.refeicao.create({
      data: {
        nome,
        descricao: descricao ?? null,
        dataHora: new Date(dataHora),
        dentroDaDieta,
        usuarioId: userId,
      },
      select: {
        id: true,
        nome: true,
        descricao: true,
        dataHora: true,
        dentroDaDieta: true,
      },
    });

    return res.status(201).json(refeicao);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Erro ao criar refeição." });
  }
});

export default router; 
