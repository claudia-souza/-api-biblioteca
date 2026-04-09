import express from "express";
const router = express.Router();
import * as autoresController from "../controllers/autoresController.js";

// ======================================
// ROTA PARA LISTAR TODOS OS AUTORES
// ======================================
router.get("/", autoresController.listarTodos);

// ======================================
// ROTA PARA BUSCAR AUTOR POR NOME
// ======================================
router.get("/busca", autoresController.buscarPorNome);

// ======================================
// ROTA PARA BUSCAR AUTOR POR ID
// ======================================
router.get("/:id", autoresController.buscarPorId);

// ======================================
// ROTA PARA CADASTRAR UM NOVO AUTOR
// ======================================
router.post("/", autoresController.cadastrar);

// ======================================
// ROTA PARA ATUALIZAR UM AUTOR
// ======================================
router.put("/:id", autoresController.atualizar);

// ======================================
// ROTA PARA DELETAR UM AUTOR
// ======================================
router.delete("/:id", autoresController.remover);

export default router;
