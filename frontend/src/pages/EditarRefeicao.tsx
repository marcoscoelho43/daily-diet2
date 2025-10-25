import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { api } from "../services/api";

type Refeicao = {
  id: number;
  nome: string;
  descricao: string | null;
  dataHora: string;      // ISO
  dentroDaDieta: boolean;
};

export default function EditarRefeicao() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);

  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [dataHora, setDataHora] = useState("");
  const [dentroDaDieta, setDentroDaDieta] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const { data } = await api.get<Refeicao>(`/refeicoes/${id}`);
        setNome(data.nome);
        setDescricao(data.descricao ?? "");
        // converter ISO -> datetime-local (YYYY-MM-DDTHH:mm)
        const dt = new Date(data.dataHora);
        const y = dt.getFullYear();
        const m = String(dt.getMonth() + 1).padStart(2, "0");
        const d = String(dt.getDate()).padStart(2, "0");
        const hh = String(dt.getHours()).padStart(2, "0");
        const mm = String(dt.getMinutes()).padStart(2, "0");
        setDataHora(`${y}-${m}-${d}T${hh}:${mm}`);
        setDentroDaDieta(data.dentroDaDieta);
      } catch (err) {
        console.error(err);
        alert("Refeição não encontrada.");
        navigate("/refeicoes");
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, [id, navigate]);

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    try {
      setSalvando(true);
      await api.put(`/refeicoes/${id}`, {
        nome,
        descricao: descricao || null,
        dataHora: new Date(dataHora).toISOString(),
        dentroDaDieta,
      });
      navigate("/refeicoes");
    } catch (err) {
      console.error(err);
      alert("Não foi possível salvar.");
    } finally {
      setSalvando(false);
    }
  }

  async function remover() {
    if (!confirm("Remover esta refeição?")) return;
    try {
      await api.delete(`/refeicoes/${id}`);
      navigate("/refeicoes");
    } catch (err) {
      console.error(err);
      alert("Erro ao remover.");
    }
  }

  if (carregando) return <div style={wrap}><p>Carregando...</p></div>;

  return (
    <div style={wrap}>
      <h1>Editar refeição</h1>

      <form onSubmit={salvar} style={form}>
        <label style={label}>
          Nome*
          <input style={input} required value={nome} onChange={(e) => setNome(e.target.value)} />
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

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button type="submit" disabled={salvando} style={btnPrim}>
            {salvando ? "Salvando..." : "Salvar"}
          </button>
          <button type="button" onClick={remover} style={btnDanger}>Excluir</button>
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
const btnDanger: React.CSSProperties = { ...btnBase, background: "#ef4444", color: "white" }; 
