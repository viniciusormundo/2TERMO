const {carregarDados}= require("./aula01");

function gerarRelatorioStatus(maquinas) {
    console.log("=== RELATORIO DO SUPERVISOR ===");

    console.log(`Total de maquinas cadastradas: ${maquinas.length}`);

    // Aplicacão de Filtro por status 
    const emManutencao = maquinas.filter((m) => m.status === "Em Manutenção");
    console.log(`Maquinas em manutencao (${emManutencao.length})`);
    emManutencao.forEach((m) => console.log (` - ID ${m.id}: ${m.nome}`));
    // => = Implica

    // Por setor
    const setorUsinagem = maquinas.filter ((m) => m.setor === 'Usinagem');
    console.log(`Maquinas no setor de Usinagem> ${setorUsinagem.length}`);
}

 // TESTE
 const lista = carregarDados();
 gerarRelatorioStatus(lista);