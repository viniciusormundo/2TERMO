// Puxa o código do arquivo da aula 01
const {carregarDados}= require("./aula01");

// Monta um resumo na tela separando e contando as máquinas por situação e setor
function gerarRelatorioStatus(maquinas) {
    console.log("=== RELATORIO DO SUPERVISOR ===");

    // Mostra o número total de máquinas que vieram na lista
    console.log(`Total de maquinas cadastradas: ${maquinas.length}`);

    // Aplicacão de Filtro por status 
    // Separa em uma nova lista só as máquinas que estão paradas para conserto
    const emManutencao = maquinas.filter((m) => m.status === "Em Manutenção");
    console.log(`Maquinas em manutencao (${emManutencao.length})`);

    // Passa por cada máquina dessa lista filtrada para mostrar o ID e o nome dela na tela
    emManutencao.forEach((m) => console.log (` - ID ${m.id}: ${m.nome}`));
    // => = Implica

    // Por setor
    const setorUsinagem = maquinas.filter ((m) => m.setor === 'Usinagem');
    console.log(`Maquinas no setor de Usinagem> ${setorUsinagem.length}`);
}

// Carrega a lista completa do arquivo e gera o relatório na tela
 // TESTE
 const lista = carregarDados();
 gerarRelatorioStatus(lista);