-- Active: 1788435101647@@127.0.0.1@3308@smartcoffee_procedures_vinicius

-- EX 0: Estrutura básica (modelo)

CREATE FUNCTION nome_funcao (p_parametro TIPO_DE_DADO)
RETURNS TIPO_DE_RETORNO
DETERMINISTIC
BEGIN
    -- PROCESSAMENTO
    RETURN VALOR;
END $$
DELIMITER ;

-- Obs: RETURNS: informa qual tipo será devolvido. RETURN informa o
-- resultado devolvido

-- EX 1: Total de Item
DELIMITER $$

CREATE FUNCTION calcular_total_item
(p_preco DECIMAL(10,2), p_quantidade INT)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    RETURN p_preco * p_quantidade;
END $$
DELIMITER ;
-- OBS: agora a função pode ser usada como se fosse uma função nativa
-- Apresentar resultados do FUNCTION
SELECT nome,preco,quantidade,calcular_total_item(preco, 3) AS total_3_unidades
FROM produto;

-- EX 2 COM DECISÂO - BASE DE FIDELIDADE
DELIMITER $$
CREATE FUNCTION classificar_fidelidade
(p_pontos INT)
reTURNS VARCHAR(20)
DETERMINISTIC
BEGIN
IF p_pontos >= 500 THEN
    RETURN 'OURO';
ELSEIF p_pontos >= 200 THEN
    RETURN 'PRATA';
ELSE
    RETURN 'BRONZE';
END IF;
END $$
DELIMITER ;

SElECT nome, pontos_fidelidade, classificar_fidelidade(pontos_fidelidade) AS nivel
FROM cliente;

-- EX 3: EXEMPLO COM VARIÁVEL LOCAL
DELIMITER $$
CREATE FUNCTION calcular_desconto
(
    p_valor DECIMAL(10,2),
    p_pontos INT
)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    DECLARE v_percentual DECIMAL (5,2);
    IF p_pontos >= 500 THEN
        SET v_percentual = 0.10;
    ELSEIF p_pontos >= 200 THEN
        SET v_percentual = 0.05;
    ELSE
        SET v_percentual = 0.00;
    END IF;
    RETURN p_valor * p_percentual;
END $$
DELIMITER ;

-- Atividade Ampliada - AULA 14 e 15
-- 1 calcular_total_item
CREATE FUNCTION calcular_total_item
(p_preco DECIMAL(10,2), p_quantidade INT)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    RETURN p_preco * p_quantidade;
END $$


-- 2 classificar_fidelidade
CREATE FUNCTION classificar_fidelidade
(p_pontos INT)
RETURNS VARCHAR(20)
DETERMINISTIC
BEGIN
    IF p_pontos >= 500 THEN
        RETURN 'OURO';
    ELSEIF p_pontos >= 200 THEN
        RETURN 'PRATA';
    ELSE
        RETURN 'BRONZE';
    END IF;
END $$


-- 3 calcular_desconto
CREATE FUNCTION calcular_desconto
(
    p_valor DECIMAL(10,2),
    p_pontos INT
)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    DECLARE v_percentual DECIMAL(5,2);
    
    IF p_pontos >= 500 THEN
        SET v_percentual = 0.10;
    ELSEIF p_pontos >= 200 THEN
        SET v_percentual = 0.05;
    ELSE
        SET v_percentual = 0.00;
    END IF;
    
    RETURN p_valor * v_percentual;
END $$


-- 4 situacao_estoque
CREATE FUNCTION situacao_estoque
(p_quantidade INT)
RETURNS VARCHAR(20)
DETERMINISTIC
BEGIN
    IF p_quantidade = 0 THEN
        RETURN 'ESGOTADO';
    ELSEIF p_quantidade <= 5 THEN
        RETURN 'ESTOQUE BAIXO';
    ELSE
        RETURN 'NORMAL';
    END IF;
END $$

DELIMITER ;

-- 5 - Testar todas em SELECT 
SELECT 
    p.nome AS produto,
    p.preco,
    3 AS qtd_exemplo,
    calcular_total_item(p.preco, 3) AS total_3_unidades,
    calcular_desconto(p.preco, 500) AS valor_desconto_ouro,
    e.quantidade AS estoque_atual,
    situacao_estoque(e.quantidade) AS status_estoque
FROM produto p
JOIN estoque e ON p.id_produto = e.id_produto;

-- Teste da função de fidelidade para os clientes
SELECT 
    nome, 
    pontos_fidelidade, 
    classificar_fidelidade(pontos_fidelidade) AS nivel_fidelidade
FROM cliente;