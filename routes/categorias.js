const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// Caminho para o arquivo JSON de categorias [cite: 19, 29]
const DATA_PATH = path.join(__dirname, '../data/categorias.json');

// Função auxiliar para ler dados
const lerCategorias = () => {
    const dados = fs.readFileSync(DATA_PATH, 'utf-8');
    return JSON.parse(dados || '[]');
};

// Função auxiliar para salvar dados
const salvarCategorias = (dados) => {
    fs.writeFileSync(DATA_PATH, JSON.stringify(dados, null, 2));
};

// 1. GET /categorias - Listar todas [cite: 14]
router.get('/', (req, res) => {
    const categorias = lerCategorias();
    res.json(categorias);
});

// 2. GET /categorias/:id - Buscar por ID [cite: 15]
router.get('/:id', (req, res) => {
    const categorias = lerCategorias();
    const categoria = categorias.find(c => c.id == req.params.id);
    if (!categoria) return res.status(404).json({ erro: "Categoria não encontrada" });
    res.json(categoria);
});

// 3. POST /categorias - Criar nova [cite: 16, 21]
router.post('/', (req, res) => {
    const { nome } = req.body;

    if (!nome) {
        return res.status(400).json({ erro: "O nome da categoria é obrigatório" }); // [cite: 20]
    }

    const categorias = lerCategorias();
    const novaCategoria = { 
        id: Date.now(), // ID gerado automaticamente 
        nome 
    };
    
    categorias.push(novaCategoria);
    salvarCategorias(categorias);
    res.status(201).json(novaCategoria); // Status 201 para criação [cite: 16]
});

// 4. DELETE /categorias/:id - Remover [cite: 18]
router.delete('/:id', (req, res) => {
    const categorias = lerCategorias();
    const novasCategorias = categorias.filter(c => c.id != req.params.id);

    if (categorias.length === novasCategorias.length) {
        return res.status(404).json({ erro: "Categoria não encontrada" });
    }

    salvarCategorias(novasCategorias);
    res.status(204).send();
});

module.exports = router;