// Puxa a função que salva os dados do arquivo da aula 4
const {salvarMaquinas} = require('./aula04');

const lista = path.join(__dirname, 'maquinas.json');

// Abre o arquivo e transforma o texto em uma lista
function carregarDados() {
    if (!fs.existsSync(lista)) {
        return[];
    }
    const texto = fs.readFileSync(lista, 'utf-8');
    if (!texto.trim()) {
        return[];
    }
    return JSON.parse(texto);
}

// Adiciona uma máquina nova, mas antes checa se o ID já existe para não duplicar
function adicionarMaquinaComValidacao(novaMaquina) {
    const maquinas = carregarDados();

    // Verificar se existe o mesmo ID:
    const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id);
    // some = Todo o array

    if (idJaExiste) {
        console.error(`[Erro] Operacao cancelada: Já existe uma maquina com o ID ${novaMaquina.id}.`)
        return false // Se o ID já existe = erro. Ao contrário, continue
    }
    maquinas.push(novaMaquina); // Push = Adiciona a nova máquina
    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina '${novaMaquina.nome}' adicionada com sucesso!`);
    return true;
}

// Teste de gravação
adicionarMaquinaComValidacao({id: 1, nome: "Torno", setor: "Usinagem", status: "Operacional"}); // Deve Falhar
adicionarMaquinaComValidacao({id: 5, nome: "Guilhotina Hidraulica", setor: "Corte", status: "Operacional"}) // Deve salvar