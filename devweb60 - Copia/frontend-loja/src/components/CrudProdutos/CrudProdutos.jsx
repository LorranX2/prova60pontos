// src/pages/CrudProdutos.jsx
import { useEffect, useState } from "react";
import "./CrudProdutos.css";

const API = "http://localhost:4000/api/produtos";
const API_CATEGORIAS = "http://localhost:4000/api/categorias";
const API_MARCAS = "http://localhost:4000/api/marcas";

export default function CrudProdutos() {
  const [lista, setLista] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [marcas, setMarcas] = useState([]);
  const [form, setForm] = useState({
    id: null,
    nome: "",
    descricao: "",
    categoria_id: "",
    marca_id: "",
    preco: "",
    estoque: "",
  });

  const emEdicao = form.id !== null;

  // Carregar lista inicial da API

  async function carregarProdutos() {
    const res = await fetch(API);
    const dados = await res.json();
    setLista(dados || []);
  }

  useEffect(() => {
    carregarProdutos();
    carregarCategorias();
    carregarMarcas();
  }, []); // ← evita loop

  async function carregarCategorias() {
    const res = await fetch(API_CATEGORIAS);
    const dados = await res.json();
    setCategorias(dados || []);
  }

  async function carregarMarcas() {
    const res = await fetch(API_MARCAS);
    const dados = await res.json();
    setMarcas(dados || []);
  }


  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function limparForm() {
    setForm({ id: null, nome: "", });
  }

  async function criarProduto() {
    console.log(form)
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
        descricao: form.descricao,
        categoria_id: Number(form.categoria_id),
        marca_id: Number(form.marca_id),
        preco: form.preco,
        estoque: form.estoque,

      }),
    });
    const novo = await res.json();
    console.log(novo);
    setLista((antiga) => [novo, ...antiga]);
    limparForm();
  }

  async function atualizarProduto() {
    const res = await fetch(`${API}/${form.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
        descricao: form.descricao,
        categoria_id: form.categoria_id,
        marca_id: form.marca_id,
        preco: form.preco,
        estoque: form.estoque,

      }),
    });
    const atualizado = await res.json();

    setLista((itens) =>
      itens.map((a) => (a.id === atualizado.id ? atualizado : a))
    );
    limparForm();
  }

  async function removerProduto(id) {
    const confirmar = window.confirm("Tem certeza que deseja remover este Produto?");
    if (!confirmar) return;

    await fetch(`${API}/${id}`, { method: "DELETE" });
    setLista((itens) => itens.filter((a) => a.id !== id));
  }

  function iniciarEdicao(Produto) {
    setForm(Produto);
  }

  function onSubmit(e) {
    e.preventDefault();
    if (emEdicao) atualizarProduto();
    else criarProduto();
  }

  return (
    <div className="card crud">
      <h2 className="crud__title">Gestão de Produtos</h2>
      <p className="crud__subtitle">CRUD simples de Produtos consumindo API.</p>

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
              placeholder="Ex.: Teclado"
            />
          </div>


          <div className="form-field">
            <label className="label">Descrição</label>
            <input
              className="input"
              type="text"
              name="descricao"
              value={form.descricao}
              onChange={handleChange}
              placeholder="Digite uma descrição"
            />
          </div>


          <div className="form-field">
            <label className="label">Categorias</label>
            <select
              className="input"
              name="categoria_id"
              value={form.categoria_id}
              onChange={handleChange}
            >
              <option value="">Selecione</option>
              {categorias.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.nome}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label className="label">Marcas</label>
            <select
              className="input"
              name="marca_id"
              value={form.marca_id}
              onChange={handleChange}
            >
              <option value="">Selecione</option>
              {marcas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.nome}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label className="label">preço</label>
            <input
              className="input"
              type="number"
              name="preco"
              value={form.preco}
              onChange={handleChange}
              placeholder="Digite o preço"
            />
          </div>

          <div className="form-field">
            <label className="label">Estoque</label>
            <input
              className="input"
              type="number"
              name="estoque"
              value={form.estoque}
              onChange={handleChange}
              placeholder="Digite a quantidade em estoque"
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
            <th className="th"></th>
            <th className="th"></th>
            <th className="th"></th>
            <th className="th">Preço</th>
            <th className="th">Estoque</th>
          </tr>
        </thead>
        <tbody>
          {lista.length === 0 ? (
            <tr>
              <td className="td" colSpan={6}>— Nenhum Produto cadastrada —</td>
            </tr>
          ) : (
            lista.map((a) => (
              <tr key={a.id}>
                <td className="td">{a.nome}</td>
                <td className="td">{a.descricao}</td>
                <td className="td">{a.categoria_id}</td>
                <td className="td">{a.marca_id}</td>
                <td className="td">{a.preco}</td>
                <td className="td">{a.estoque}</td>
                <td className="td">
                  <div className="row-actions">
                    <button className="btn btn-small" onClick={() => iniciarEdicao(a)}>Editar</button>
                    <button className="btn btn-small" onClick={() => removerProduto(a.id)}>Remover</button>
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
