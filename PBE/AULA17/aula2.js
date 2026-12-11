// Puxa o código do arquivo anterior
const busca = require('./aula01')

// Procura na lista a máquina que tenha o mesmo ID SOLICITADO,caso não ache devolvo 'null' de propósito para deixar claro que a busca veio vazia.
function buscarPorId(maquinas, id) {
    const encontrada = maquinas.find((m) => m.id === id);
    return encontrada ?? null;
}
// Carrega a lista completa de máquinas para começar os testes
const lista = busca.carregarDados();

// procura o ID 2. Se achar, mostra o nome; se não, avisa que não encontrou.
const busca1 = buscarPorId(lista, 2);
console.log("Busca ID 2:", busca1 ? busca1.nome : "Maquina nao encontrada.");

//  procura um ID que não existe para ter certeza de que o código não trava.
const busca2 = buscarPorId(lista, 99);
console.log("Busca ID 99:", busca2 ? busca2.nome : "Maquina nao encontrada.");