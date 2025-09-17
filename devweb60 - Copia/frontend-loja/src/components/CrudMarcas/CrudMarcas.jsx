import { useEffect, useState } from "react";
import "./CrudMarcas.css";

const API = "http://localhost:4000/api/marcas";

export default function CrudMarcas() {
  const [lista, setLista] = useState([]);
  const [form, setForm] = useState({
    id: null,
    nome: "",

  });

  const [page, setPage] = useState(1)
  

  const emEdicao = form.id !== null;

  // Helpers
  async function carregarMarcas(p = page) {
    const res = await fetch(`${API}`);
    const dados = await res.json();
    setLista(dados || []);
    
  }


  // Carregamento inicial
  useEffect(() => {
    carregarMarcas(page);
  }, [page]); // ← evita loop

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function limparForm() {
    setForm({
      id: null,
      nome: "",
    });
  }

  async function criarMarcas() {
    if (!form.nome.trim()) { alert("Informe o nome."); return; }
  
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
      }),
    });
    const novo = await res.json();
    setLista((antiga) => [novo, ...antiga]);
    limparForm();
  }

  async function atualizarMarcas() {
    const res = await fetch(`${API}/${form.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
      }),
    });
    const atualizado = await res.json();
    setLista((itens) => itens.map((a) => (a.id === atualizado.id ? atualizado : a)));
    limparForm();
  }

  async function removerMarcas(id) {
    const confirmar = window.confirm("Tem certeza que deseja remover este Marca?");
    if (!confirmar) return;

    await fetch(`${API}/${id}`, { method: "DELETE" });
    setLista((itens) => itens.filter((a) => a.id !== id));
  }

  function iniciarEdicao(p) {
    // Quando editar, manter o disciplina_id; se vier nulo, usar "" para o select
    setForm({
      id: p.id,
      nome: p.nome || "",
    });
  }

  function onSubmit(e) {
    e.preventDefault();
    if (emEdicao) atualizarMarcas();
    else criarMarcas();
  }

  return (
    <div className="card crud">
      <h2 className="crud__title">Gestão de Marcas</h2>
      <p className="crud__subtitle">CRUD simples de Marcas consumindo API.</p>

      {/* FORMULÁRIO */}
      <form onSubmit={onSubmit} className="crud__form">
        <div className="form-row">
          <div className="form-field">
            <label className="label">Nome</label>
            <input
              className="input"
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Digite um nome"
            />
          </div>

        </div>

        <div className="actions">
          <button type="submit" className="btn btn-primary">
            {emEdicao ? "Atualizar" : "Adicionar"}
          </button>
          <button type="button" onClick={limparForm} className="btn btn-ghost">
            Limpar
          </button>
        </div>
      </form>

      {/* LISTA */}
      <table className="table">
        <thead>
          <tr>
            <th className="th">Nome</th>

          </tr>
        </thead>
        <tbody>
          {lista.length === 0 ? (
            <tr>
              <td className="td" colSpan={1}>— Nenhum Marca cadastrado —</td>
            </tr>
          ) : (
            lista.map((p) => (
              <tr key={p.id}>
                <td className="td">{p.nome}</td>
                <td className="td">
                  <div className="row-actions">
                    <button className="btn btn-small" onClick={() => iniciarEdicao(p)}>Editar</button>
                    <button className="btn btn-small" onClick={() => removerMarcas(p.id)}>Remover</button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      
      
</div>

  );
}