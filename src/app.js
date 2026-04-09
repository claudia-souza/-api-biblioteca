import express from "express";
const app = express();

import livrosRoutes from "./routes/livrosRoutes.js";
import autoresRoutes from "./routes/autoresRoutes.js";

app.use(express.json());

// Rotas
app.use("/livros", livrosRoutes);
app.use("/autores", autoresRoutes);

app.get("/", (req, res) => {
  res.json({ message: "API de Biblioteca rodando (ES Modules)" });
});

export default app;
