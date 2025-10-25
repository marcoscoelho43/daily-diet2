// src/pages/Cadastro.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

export default function Cadastro() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function handleCadastro(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api.post("/usuarios", { nome, email, senha });
      alert("Cadastro realizado com sucesso!");
      navigate("/login");
    } catch (err: any) {
      alert(err?.response?.data?.message ?? "Erro ao cadastrar");
      console.error(err);
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: "40px auto" }}>
      <h1>Crie sua conta</h1>
      <form onSubmit={handleCadastro}>
        <input
          type="text"
          placeholder="Nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
          style={{ display: "block", width: "100%", marginBottom: 12 }}
        />
        <input
          type="email"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ display: "block", width: "100%", marginBottom: 12 }}
        />
        <input
          type="password"
          placeholder="senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
          style={{ display: "block", width: "100%", marginBottom: 12 }}
        />
        <button type="submit">Cadastrar</button>
      </form>

      <div style={{ marginTop: 12 }}>
        <a href="/login">Já tenho conta</a>
      </div>
    </div>
  );
} 
