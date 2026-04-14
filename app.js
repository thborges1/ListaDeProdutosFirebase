// Lista separada do Crud para melhor organização do código

import { adicionarProduto, listarProdutos, editarProduto, removerProduto } from "./crud.js";

const lista = document.getElementById("product-list");
const input = document.getElementById("product-input");
const botao = document.getElementById("add-product");

// Listar produtos
async function renderizar() {
    const dados = await listarProdutos();

    lista.innerHTML = "";

    Object.keys(dados).forEach(id => {
        const p = dados[id];

        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = p.nome;

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.classList.add("edit");

        btnEditar.addEventListener("click", async () => {
            const novoNome = prompt("Novo nome:", p.nome);
            if (novoNome) {
                await editarProduto(id, novoNome);
                renderizar();
            }
        });

        const btnDelete = document.createElement("button");
        btnDelete.textContent = "Deletar";
        btnDelete.classList.add("delete");

        btnDelete.addEventListener("click", async () => {
            await removerProduto(id);
            renderizar();
        });

        li.appendChild(span);
        li.appendChild(btnEditar);
        li.appendChild(btnDelete);

        lista.appendChild(li);
    });
}

// Botão pra adicionar ao banco de dados
botao.addEventListener("click", async () => {
    if (input.value.trim() !== "") {
        await adicionarProduto(input.value);
        input.value = "";
        renderizar();
    }
});

// iniciar
renderizar();

