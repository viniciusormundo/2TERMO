
CREATE DATABASE IF NOT EXISTS assistencia_tecnica;

USE assistencia_tecnica;

-- TABELA CLIENTE
CREATE TABLE CLIENTE (
    id_cliente INT AUTO_INCREMENT PRIMARY KEY,
    cliente_nome VARCHAR(100) NOT NULL,
    telefone VARCHAR(15) NOT NULL,
    email VARCHAR(120) NULL
);

-- TABELA TECNICO
CREATE TABLE TECNICO (
    id_tecnico INT AUTO_INCREMENT PRIMARY KEY,
    nome_tecnico VARCHAR(100) NOT NULL,
    especialidade VARCHAR(100) NOT NULL
);

-- TABELA EQUIPAMENTO
CREATE TABLE EQUIPAMENTO (
    id_equipamento INT AUTO_INCREMENT PRIMARY KEY,
    modelo VARCHAR(100) NOT NULL,
    numero_serie INT NOT NULL UNIQUE,
    id_cliente INT NOT NULL,

    CONSTRAINT fk_equipamento_cliente
    FOREIGN KEY (id_cliente)
    REFERENCES CLIENTE(id_cliente)
);

-- TABELA CHAMADO
CREATE TABLE CHAMADO (
    id_chamado INT AUTO_INCREMENT PRIMARY KEY,
    descricao_defeito VARCHAR(200) NOT NULL,
    data_abertura DATETIME NOT NULL,
    status_defeito VARCHAR(10) NOT NULL
        CHECK (status_defeito IN ('ATIVO', 'INATIVO')),

    id_equipamento INT NOT NULL,
    id_tecnico INT NOT NULL,

    CONSTRAINT fk_chamado_equipamento
    FOREIGN KEY (id_equipamento)
    REFERENCES EQUIPAMENTO(id_equipamento),

    CONSTRAINT fk_chamado_tecnico
    FOREIGN KEY (id_tecnico)
    REFERENCES TECNICO(id_tecnico)
);

-- TABELA PECA
CREATE TABLE PECA (
    id_peca INT AUTO_INCREMENT PRIMARY KEY,
    nome_peca VARCHAR(100) NOT NULL,
    valor INT NOT NULL
);

-- TABELA DE RELACIONAMENTO CHAMADO_PECA
CREATE TABLE CHAMADO_PECA (
    id_chamado INT NOT NULL,
    id_peca INT NOT NULL,

    PRIMARY KEY (id_chamado, id_peca),

    CONSTRAINT fk_cp_chamado
    FOREIGN KEY (id_chamado)
    REFERENCES CHAMADO(id_chamado),

    CONSTRAINT fk_cp_peca
    FOREIGN KEY (id_peca)
    REFERENCES PECA(id_peca)
);
