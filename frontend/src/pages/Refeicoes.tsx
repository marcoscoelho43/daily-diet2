// src/pages/Refeicoes.tsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../services/api";

type Refeicao = {
  id: number;
  nome: string;
  descricao: string | null;
  dataHora: string;      // ISO
  dentroDaDieta: boolean;
};

export default function Refeicoes() {
  const [lista, setLista] = useState<Refeicao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const navigate = useNavigate();

  const nomeUsuario = localStorage.getItem("usuarioNome") ?? "usuário";

  async function carregar() {
    try {
      setCarregando(true);
      const { data } = await api.get<Refeicao[]>("/refeicoes");
      setLista(data);
    } catch (err) {
      console.error(err);
      alert("Não foi possível carregar as refeições. Faça login novamente.");
      navigate("/login");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function remover(id: number) {
    if (!confirm("Tem certeza que deseja remover esta refeição?")) return;
    try {
      await api.delete(`/refeicoes/${id}`);
      setLista((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error(err);
      alert("Erro ao remover refeição.");
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: 16 }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0 }}>Olá, {nomeUsuario}!</h1>
          <p style={{ marginTop: 4, opacity: 0.75 }}>Você está na tela de Refeições ✅</p>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <Link to="/nova" style={botaoPrimario}>➕ Nova refeição</Link>
          <button
            onClick={() => { localStorage.clear(); navigate("/login"); }}
            style={botaoSecundario}
          >
            Sair
          </button>
        </div>
      </header>

      {carregando ? (
        <p>Carregando...</p>
      ) : lista.length === 0 ? (
        <div style={{ textAlign: "center", padding: "48px 0" }}>
          <p>Nenhuma refeição cadastrada ainda.</p>
          <Link to="/nova" style={botaoPrimario}>Cadastrar a primeira ➜</Link>
        </div>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12 }}>
          {lista.map((r) => (
            <li key={r.id} style={card}>
              <div style={{ display: "grid", gap: 4 }}>
                <strong>{r.nome}</strong>
                {r.descricao && <span style={{ opacity: 0.8 }}>{r.descricao}</span>}
                <small style={{ opacity: 0.65 }}>
                  {new Date(r.dataHora).toLocaleString()} • {r.dentroDaDieta ? "Dentro da dieta" : "Fora da dieta"}
                </small>
              </div>

              <div style={{ display: "flex", gap: 8 }}>
                <Link to={`/refeicoes/${r.id}/editar`} style={botaoSecundario}>Editar</Link>
                <button onClick={() => remover(r.id)} style={botaoPerigo}>Excluir</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* --- estilos inline simples --- */
const botaoBase: React.CSSProperties = {
  display: "inline-block",
  padding: "10px 14px",
  borderRadius: 10,
  border: "1px solid transparent",
  textDecoration: "none",
  cursor: "pointer",
  fontSize: 14,
};

const botaoPrimario: React.CSSProperties = {
  ...botaoBase,
  background: "#10b981",
  color: "white",
};

const botaoSecundario: React.CSSProperties = {
  ...botaoBase,
  background: "white",
  borderColor: "#d1d5db",
  color: "#111827",
};

const botaoPerigo: React.CSSProperties = {
  ...botaoBase,
  background: "#ef4444",
  color: "white",
};

const card: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: 16,
  border: "1px solid #e5e7eb",
  borderRadius: 12,
  background: "white",
}; 
