import livros from "../models/livros.js";

// ===============================
// LISTAR TODOS OS LIVROS
// ===============================
export const listarTodos = (req, res) => {
  res.json(livros);
};

// ===============================
// BUSCAR LIVRO POR ID
// ===============================
export const buscarPorId = (req, res) => {
  const id = parseInt(req.params.id);
  const livro = livros.find((l) => l.id === id);

  if (!livro) {
    return res.status(404).json({ mensagem: "Livro não encontrado" });
  }

  res.json(livro);
};

// ===============================
// CADASTRAR LIVRO
// ===============================
export const cadastrar = (req, res) => {
  const { titulo, autor, editora, isbn, ano } = req.body;
  const novoLivro = {
    id: livros.length > 0 ? livros[livros.length - 1].id + 1 : 1,
    titulo,
    autor,
    editora,
    isbn,
    ano,
  };
  livros.push(novoLivro);
  res.status(201).json(novoLivro);
};

// ===============================
// ATUALIZAR LIVRO
// ===============================
export const atualizar = (req, res) => {
  const id = parseInt(req.params.id);
  const { titulo, autor, editora, isbn, ano } = req.body;
  const livro = livros.find((l) => l.id === id);

  if (!livro) {
    return res.status(404).json({ mensagem: "Livro não encontrado" });
  }

  livro.titulo = titulo;
  livro.autor = autor;
  livro.editora = editora;
  livro.isbn = isbn;
  livro.ano = ano;

  res.json(livro);
};

// ===============================
// REMOVER LIVRO
// ===============================
export const remover = (req, res) => {
  const id = parseInt(req.params.id);
  const index = livros.findIndex((l) => l.id === id);

  if (index === -1) {
    return res.status(404).json({ mensagem: "Livro não encontrado" });
  }

  const livroRemovido = livros.splice(index, 1);
  res.json(livroRemovido[0]);
};

// ===============================
// BUSCAR LIVRO POR TITULO (EXTRA)
// ===============================
export const buscarPorTitulo = (req, res) => {
  const { titulo } = req.query;
  if (!titulo) {
    return res.status(400).json({ mensagem: "O título é obrigatório" });
  }
  const livrosFiltrados = livros.filter((l) =>
    l.titulo.toLowerCase().includes(titulo.toLowerCase()),
  );
  res.json(livrosFiltrados);
};
