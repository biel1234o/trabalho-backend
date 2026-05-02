const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// Caminho para o arquivo JSON de dados
const DATA_PATH = path.join(__dirname, '../data/produtos.json');

// Funções auxiliares para ler e salvar os dados
const lerProdutos = () => {
    const dados = fs.readFileSync(DATA_PATH, 'utf-8');
    return JSON.parse(dados || '[]');
};

const salvarProdutos = (dados) => {
    fs.writeFileSync(DATA_PATH, JSON.stringify(dados, null, 2));
};

// 1. GET /produtos - Listar todos [cite: 14]
router.get('/', (req, res) => {
    const produtos = lerProdutos();
    res.json(produtos);
});

// 2. GET /produtos/:id - Buscar por ID [cite: 15]
router.get('/:id', (req, res) => {
    const produtos = lerProdutos();
    const produto = produtos.find(p => p.id == req.params.id);
    if (!produto) return res.status(404).json({ erro: "Produto não encontrado" }); // [cite: 15]
    res.json(produto);
});

// 3. POST /produtos - Criar novo [cite: 16]
router.post('/', (req, res) => {
    const { nome, preco, categoriaId } = req.body;

    // Validação de campos obrigatórios [cite: 20]
    if (!nome || !preco) {
        return res.status(400).json({ erro: "Nome e preço são obrigatórios" });
    }

    const produtos = lerProdutos();
    const novoProduto = { 
        id: Date.now(), // Gera ID automático 
        nome, 
        preco, 
        categoriaId 
    };
    
    produtos.push(novoProduto);
    salvarProdutos(produtos);
    res.status(201).json(novoProduto); // Retorna 201 ao criar [cite: 16]
});

// 4. PUT /produtos/:id - Atualizar [cite: 17]
router.put('/:id', (req, res) => {
    const { nome, preco, categoriaId } = req.body;
    const produtos = lerProdutos();
    const index = produtos.findIndex(p => p.id == req.params.id);

    if (index === -1) return res.status(404).json({ erro: "Produto não encontrado" }); // [cite: 17]

    produtos[index] = { ...produtos[index], nome, preco, categoriaId };
    salvarProdutos(produtos);
    res.json(produtos[index]);
});

// 5. DELETE /produtos/:id - Remover [cite: 18]
router.delete('/:id', (req, res) => {
    const produtos = lerProdutos();
    const novosProdutos = produtos.filter(p => p.id != req.params.id);

    if (produtos.length === novosProdutos.length) {
        return res.status(404).json({ erro: "Produto não encontrado" }); // [cite: 18]
    }

    salvarProdutos(novosProdutos);
    res.status(204).send(); // Sucesso sem conteúdo
});

module.exports = router;