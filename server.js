
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Modelo da única entidade: Despesa
const Despesa = mongoose.model("Despesa", new mongoose.Schema({
  descricao: {
    type: String,
    required: true,
    trim: true
  },
  valor: {
    type: Number,
    required: true,
    min: 0.01
  },
  categoria: {
    type: String,
    required: true,
    trim: true
  }
}));

// Cadastrar despesa
app.post("/despesas", async (req, res) => {
  try {
    const { descricao, valor, categoria } = req.body;

    if (
      typeof descricao !== "string" ||
      !descricao.trim() ||
      !Number.isFinite(valor) ||
      valor <= 0 ||
      typeof categoria !== "string" ||
      !categoria.trim()
    ) {
      return res.status(400).json({
        erro: "Informe descrição, valor positivo e categoria."
      });
    }

    const despesa = await Despesa.create({
      descricao,
      valor,
      categoria
    });

    res.status(201).json(despesa);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao cadastrar despesa." });
  }
});

// Listar todas as despesas
app.get("/despesas", async (req, res) => {
  try {
    const despesas = await Despesa.find().sort({ _id: -1 });
    res.json(despesas);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao listar despesas." });
  }
});

// Buscar uma despesa pelo ID
app.get("/despesas/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const despesa = await Despesa.findById(req.params.id);

    if (!despesa) {
      return res.status(404).json({ erro: "Despesa não encontrada." });
    }

    res.json(despesa);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar despesa." });
  }
});

// Editar uma despesa
app.put("/despesas/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const { descricao, valor, categoria } = req.body;

    if (
      typeof descricao !== "string" ||
      !descricao.trim() ||
      !Number.isFinite(valor) ||
      valor <= 0 ||
      typeof categoria !== "string" ||
      !categoria.trim()
    ) {
      return res.status(400).json({
        erro: "Informe descrição, valor positivo e categoria."
      });
    }

    const despesa = await Despesa.findByIdAndUpdate(
      req.params.id,
      { descricao, valor, categoria },
      { new: true, runValidators: true }
    );

    if (!despesa) {
      return res.status(404).json({ erro: "Despesa não encontrada." });
    }

    res.json(despesa);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao editar despesa." });
  }
});

// Excluir uma despesa
app.delete("/despesas/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const despesa = await Despesa.findByIdAndDelete(req.params.id);

    if (!despesa) {
      return res.status(404).json({ erro: "Despesa não encontrada." });
    }

    res.json({ mensagem: "Despesa excluída com sucesso." });
  } catch (error) {
    res.status(500).json({ erro: "Erro ao excluir despesa." });
  }
});

// Inicialização do servidor
const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB conectado com sucesso!");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Erro ao conectar ao MongoDB:", error.message);
    process.exit(1);
  });
