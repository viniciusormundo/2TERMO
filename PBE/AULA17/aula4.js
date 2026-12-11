// importei os módulos nativos do Node.js
// 'fs' para conseguir ler arquivos do disco e 'path' para montar o 
// endereço do arquivo sem correr o risco de errar as barras de pasta.
const fs = require('node:fs');
const path = require('node:path');

// Define onde o arquivo 'maquinas.json' será salvo
const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

// Transforma a lista de máquinas em texto e grava dentro do arquivo
function salvarMaquinas(maquinas) {
    const jsonTexto = JSON.stringify(maquinas, null, 2);

    //Gravação das informações no disco
    fs.writeFileSync(CAMINHO_ARQUIVO, jsonTexto, 'utf-8')
    console.log("Base de dados atualizada no disco com sucesso.")
}
    // Dados para iniciar a gravação
const dadosIniciais = [
    {id: 1, nome: "Torno CNC", setor: "Usinagem", status: "Operacional"},
    {id: 2, nome: "Fresadora", setor: "Usinagem", status: "Em Manutenção"},
    {id: 3, nome: "Prensa 50T", setor: "Estamparia", status: "Operacional"}
]
// Chamar a função:
salvarMaquinas(dadosIniciais);

// Libera a função 'salvarMaquinas' para que outros arquivos possam usar depois
module.exports = {
    salvarMaquinas
};