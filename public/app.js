const form = document.getElementById('prodForm');
const lista = document.getElementById('listaProdutos');
const feedback = document.getElementById('feedback');

// Função para listar produtos 
async function carregarProdutos() {
    const res = await fetch('/produtos');
    const produtos = await res.json();
    lista.innerHTML = produtos.map(p => `
        <tr>
            <td>${p.id}</td>
            <td>${p.nome}</td>
            <td>R$ ${p.preco}</td>
            <td><button onclick="deletarProduto(${p.id})">Excluir</button></td>
        </tr>
    `).join('');
}

// Criar produto [cite: 16, 23]
form.onsubmit = async (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value;
    const preco = document.getElementById('preco').value;

    const res = await fetch('/produtos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, preco })
    });

    if (res.ok) {
        feedback.innerText = "Produto adicionado com sucesso!";
        form.reset();
        carregarProdutos();
    } else {
        feedback.innerText = "Erro ao cadastrar.";
    }
};

// Deletar produto [cite: 18, 24]
async function deletarProduto(id) {
    if (confirm("Deseja excluir?")) {
        await fetch(`/produtos/${id}`, { method: 'DELETE' });
        carregarProdutos();
    }
}

carregarProdutos();