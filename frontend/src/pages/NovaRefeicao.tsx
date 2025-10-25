import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../services/api";

export default function NovaRefeicao() {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [dataHora, setDataHora] = useState(""); // tipo "2025-10-17T19:30"
  const [dentroDaDieta, setDentroDaDieta] = useState(true);
  const [salvando, setSalvando] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setSalvando(true);
      await api.post("/refeicoes", {
        nome,
        descricao: descricao || null,
        dataHora: new Date(dataHora).toISOString(),
        dentroDaDieta,
      });
      navigate("/refeicoes");
    } catch (err) {
      console.error(err);
      alert("Não foi possível salvar a refeição.");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div style={wrap}>
      <h1>Nova refeição</h1>

      <form onSubmit={onSubmit} style={form}>
        <label style={label}>
          Nome*
          <input
            style={input}
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </label>

        <label style={label}>
          Descrição
          <textarea
            style={{ ...input, height: 90, resize: "vertical" }}
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
        </label>

        <label style={label}>
          Data e hora*
          <input
            style={input}
            required
            type="datetime-local"
            value={dataHora}
            onChange={(e) => setDataHora(e.target.value)}
          />
        </label>

        <label style={{ ...label, flexDirection: "row", gap: 8, alignItems: "center" }}>
          <input
            type="checkbox"
            checked={dentroDaDieta}
            onChange={(e) => setDentroDaDieta(e.target.checked)}
          />
          Dentro da dieta
        </label>

        <div style={{ display: "flex", gap: 10 }}>
          <button type="submit" disabled={salvando} style={btnPrim}>
            {salvando ? "Salvando..." : "Salvar"}
          </button>
          <Link to="/refeicoes" style={btnSec}>Cancelar</Link>
        </div>
      </form>
    </div>
  );
}

/* estilos */
const wrap: React.CSSProperties = { maxWidth: 640, margin: "40px auto", padding: 16 };
const form: React.CSSProperties = { display: "grid", gap: 14, marginTop: 12 };
const label: React.CSSProperties = { display: "flex", flexDirection: "column", gap: 6, fontWeight: 500 };
const input: React.CSSProperties = { border: "1px solid #e5e7eb", borderRadius: 10, padding: "10px 12px", fontSize: 14 };
const btnBase: React.CSSProperties = { padding: "10px 14px", borderRadius: 10, textDecoration: "none", border: "1px solid transparent", cursor: "pointer" };
const btnPrim: React.CSSProperties = { ...btnBase, background: "#10b981", color: "white" };
const btnSec: React.CSSProperties = { ...btnBase, background: "white", borderColor: "#d1d5db", color: "#111827" }; 

