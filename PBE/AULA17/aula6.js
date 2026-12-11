const fs = require('node:fs');
const path = require('node:path');

// Define o endereço do arquivo 'maquinas.json' 
const lista = path.join(__dirname, 'maquinas.json');

function carregarDados() {
    // Trecho base para carregamento do array json ↓
    if (!fs.existsSync(lista)) return [];
    const texto = fs.readFileSync(lista, 'utf-8');
    if(!texto.trim()) return [];    
    return JSON.parse(texto);
}

// Transforma a lista em texto e grava tudo de volta no arquivo
function salvarMaquinas(maquinas){
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}

// Trecho de atualização (update) ↓
function atualizarStatus (id, novoStatus) {
    const maquinas = carregarDados();

    const maquina = maquinas.find((m) => m.id === id)

    if (!maquina) {
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada`);
        return false;
    }
    // Guarda o status antigo só para mostrar na mensagem final e deixar claro que a alteração foi feita.
    const statusAnterior = maquina.status;
    maquina.status = novoStatus; // Faz a alteração na memória

    salvarMaquinas(maquinas); // Grava no disco
    console.log(`[SUCESSO] Maquina ID ${id} alterada: ${statusAnterior} -> '${novoStatus}`);
    return true;
}

// Teste 
console.log("=== Teste exercicio 6: Atualizar Status ===");
atualizarStatus(2, "Operacional"); // Atualiza a máquina ID 2
atualizarStatus(999, "Operacional"); // Testa em um ID inexistente