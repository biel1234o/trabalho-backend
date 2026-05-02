const express = require('express');
const app = express();

// IMPORTANTE: O nome aqui deve ser igual ao nome do arquivo na pasta routes
const produtoRoutes = require('./routes/produto'); 
const categoriaRoutes = require('./routes/categorias');

// --- CONFIGURAÇÕES (MIDDLEWARES) ---
app.use(express.json()); // [cite: 118]

// Serve os arquivos da pasta public (HTML, CSS, JS do front-end) [cite: 88, 117]
app.use(express.static('public')); 

// --- ROTAS ---
app.use('/produtos', produtoRoutes);
app.use('/categorias', categoriaRoutes);

// --- FINALIZAÇÃO ---
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});