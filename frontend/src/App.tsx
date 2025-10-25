import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Refeicoes from "./pages/Refeicoes";
import NovaRefeicao from "./pages/NovaRefeicao";
import EditarRefeicao from "./pages/EditarRefeicao";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* redireciona raiz para login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />

        {/* refeições */}
        <Route path="/refeicoes" element={<Refeicoes />} />
        <Route path="/nova" element={<NovaRefeicao />} />
        <Route path="/refeicoes/:id/editar" element={<EditarRefeicao />} />

        {/* 404 */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
} 