import autores from "../models/autores.js";
import livros from "../models/livros.js";

// ===============================
// LISTAR TODOS OS AUTORES
// ===============================
export const listarTodos = (req, res) => {
  res.json(autores);
};

// ===============================
// BUSCAR AUTOR POR ID
// ===============================
export const buscarPorId = (req, res) => {
  const id = parseInt(req.params.id);
  const autor = autores.find((a) => a.id === id);

  if (!autor) {
    return res.status(404).json({ mensagem: "Autor não encontrado" });
  }

  // Busca livros deste autor para enviar junto
  const livrosDoAutor = livros.filter((l) => l.autor === autor.nome);
  res.json({ ...autor, livros: livrosDoAutor });
};

// ===============================
// CADASTRAR AUTOR
// ===============================
export const cadastrar = (req, res) => {
  const { nome, nacionalidade } = req.body;
  const novoAutor = {
    id: autores.length > 0 ? autores[autores.length - 1].id + 1 : 1,
    nome,
    nacionalidade,
  };
  autores.push(novoAutor);
  res.status(201).json(novoAutor);
};

// ===============================
// ATUALIZAR AUTOR
// ===============================
export const atualizar = (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, nacionalidade } = req.body;
  const autor = autores.find((a) => a.id === id);

  if (!autor) {
    return res.status(404).json({ mensagem: "Autor não encontrado" });
  }

  autor.nome = nome;
  autor.nacionalidade = nacionalidade;

  res.json(autor);
};

// ===============================
// REMOVER AUTOR
// ===============================
export const remover = (req, res) => {
  const id = parseInt(req.params.id);
  const index = autores.findIndex((a) => a.id === id);

  if (index === -1) {
    return res.status(404).json({ mensagem: "Autor não encontrado" });
  }

  const autorRemovido = autores.splice(index, 1);
  res.json(autorRemovido[0]);
};

// ===============================
// BUSCAR AUTOR POR NOME (EXTRA)
// ===============================
export const buscarPorNome = (req, res) => {
  const { nome } = req.query;
  if (!nome) {
    return res.status(400).json({ mensagem: "O nome é obrigatório" });
  }
  const autoresFiltrados = autores.filter((a) =>
    a.nome.toLowerCase().includes(nome.toLowerCase()),
  );
  res.json(autoresFiltrados);
};
