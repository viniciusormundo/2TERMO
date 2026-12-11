const fs = require('node:fs');
const path = require("node:path");
// importei os módulos nativos do Node.js
// 'fs' para conseguir ler arquivos do disco e 'path' para montar o 
// endereço do arquivo sem correr o risco de errar as barras de pasta.

// usar '__dirname' para garantir que o código sempre ache o 'maquinas.json' 
const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

// tudo esta dentro da função 'carregarDados()' para deixar o código 
// organizado e fácil de entender.
function carregarDados() {
    
    // Esse 'try' funciona como um teste se der algo errado, o programa não trava, ele 
    // apenas pula para o 'catch' no final e avisa.
    try {
        
    // ele checa se o arquivo existe, se nao xistir ele retorna um array vazio.
        if (!fs.existsSync(CAMINHO_ARQUIVO)) {
            console.warn("aviso: 'maquinas.json' não encontrado. Iniciando lista vazia.");
            return [];
        }

        // ele le o aruivo, ja que ele existe, ele guarda todo o arquivo, e o utf-8 serve para que o cpmputador sonsiga ler os caracteres em portugues, ja que ele funciona navivamentre em ingles. 
        const texto = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8');

        // essa condição tira todos os espaços vazios. Se não tiver nenhuma letra,se nao tiver letra retorna uma lista vazia.
        if (!texto.trim()) {
            return [];
        }

        // o comando'JSON.parse' traduz o texto para uma lista organizada.
        return JSON.parse(texto);

    } catch (erro) {
        // se algo der errado, ele mosytra essa mensagem de erro no terminal e retorna uma lista vazia para que o programa continue rodando.
        console.error("Erro critico ao carregar dados:", erro.message);
        return [];
    }
}

// roda o programa e carrega os dados do maquinas.JSON para a conts dados.
const dados = carregarDados();

// exibe a mensagem e as maquinas carregadas com sucesso.
console.log("Maquinas carregadas com sucesso!", dados.length);