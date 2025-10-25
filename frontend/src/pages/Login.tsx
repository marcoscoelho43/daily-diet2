// src/pages/Login.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    try {
      const { data } = await api.post("/login", { email, senha });

      // Garante que nome vem completo
      if (data?.nome) {
        localStorage.setItem("usuarioNome", data.nome.trim());
        navigate("/refeicoes");
      } else {
        alert("Usuário não encontrado ou dados inválidos.");
      }
    } catch (error) {
      console.error(error);
      alert("Erro ao fazer login. Verifique suas credenciais.");
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: "50px auto", textAlign: "center" }}>
      <h2>Conecte-se</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ display: "block", width: "100%", marginBottom: 10 }}
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          style={{ display: "block", width: "100%", marginBottom: 10 }}
        />
        <button type="submit">Entrar</button>
      </form>
      <p style={{ marginTop: 10 }}>
        <a href="/cadastro">Criar conta</a>
      </p>
    </div>
  );
} 