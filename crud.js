import { app } from "./firebaseConfig.js";
import { getDatabase, ref, set, get, remove, update } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const db = getDatabase(app);

// CREATE / Criar
export async function adicionarProduto(nome) {
  const id = Date.now();

  await set(ref(db, 'produtos/' + id), {
    nome: nome
  });
}

// READ / Ler
export async function listarProdutos() {
  const snapshot = await get(ref(db, 'produtos'));

  if (snapshot.exists()) {
    return snapshot.val();
  } else {
    return {};
  }
}

// UPDATE / Atualizar
export async function editarProduto(id, novoNome) {
  await update(ref(db, 'produtos/' + id), {
    nome: novoNome
  });
}

// DELETE / Deletar
export async function removerProduto(id) {
  await remove(ref(db, 'produtos/' + id));
}