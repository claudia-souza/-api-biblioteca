import express from "express";
const router = express.Router();
import * as livrosController from "../controllers/livrosController.js";

// ======================================
// ROTA PARA LISTAR TODOS OS LIVROS
// ======================================
router.get("/", livrosController.listarTodos);

// ======================================
// ROTA PARA BUSCAR LIVRO POR TITULO
// ======================================
router.get("/busca", livrosController.buscarPorTitulo);

// ======================================
// ROTA PARA BUSCAR LIVRO POR ID
// ======================================
router.get("/:id", livrosController.buscarPorId);

// ======================================
// ROTA PARA CADASTRAR UM NOVO LIVRO
// ======================================
router.post("/", livrosController.cadastrar);

// ======================================
// ROTA PARA ATUALIZAR UM LIVRO
// ======================================
router.put("/:id", livrosController.atualizar);

// ======================================
// ROTA PARA DELETAR UM LIVRO
// ======================================
router.delete("/:id", livrosController.remover);

export default router;
