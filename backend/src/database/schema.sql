
CREATE DATABASE IF NOT EXISTS barbearia_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE barbearia_db;

-- ATENCAO: LIMPA AS TABELAS EXISTENTES
-- Execute somente se quiser recriar o banco do zero.

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS lancamentos;
DROP TABLE IF EXISTS agendamentos;
DROP TABLE IF EXISTS servicos;
DROP TABLE IF EXISTS barbeiros;
DROP TABLE IF EXISTS usuarios;

SET FOREIGN_KEY_CHECKS = 1;

-- 1. USUARIOS
CREATE TABLE usuarios (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    telefone VARCHAR(20),
    tipo ENUM('cliente', 'admin') NOT NULL DEFAULT 'cliente',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. BARBEIROS
CREATE TABLE barbeiros (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    telefone VARCHAR(20),
    ativo BOOLEAN DEFAULT TRUE,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. SERVICOS
CREATE TABLE servicos (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    descricao TEXT,
    preco DECIMAL(10,2) NOT NULL,
    duracao_minutos INT NOT NULL,
    ativo BOOLEAN DEFAULT TRUE,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. AGENDAMENTOS
CREATE TABLE agendamentos (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    usuario_id BIGINT NOT NULL,
    barbeiro_id BIGINT NOT NULL,
    servico_id BIGINT NOT NULL,

    data_agendamento DATE NOT NULL,
    hora_agendamento TIME NOT NULL,

    valor_servico DECIMAL(10,2) NOT NULL,
    duracao_minutos INT NOT NULL,

    status ENUM(
        'pendente',
        'confirmado',
        'concluido',
        'cancelado'
    ) NOT NULL DEFAULT 'pendente',

    barbeiro_id_ativo BIGINT
        GENERATED ALWAYS AS (
            CASE
                WHEN status <> 'cancelado'
                THEN barbeiro_id
                ELSE NULL
            END
        ) STORED,

    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_agendamento_usuario
        FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id),

    CONSTRAINT fk_agendamento_barbeiro
        FOREIGN KEY (barbeiro_id)
        REFERENCES barbeiros(id),

    CONSTRAINT fk_agendamento_servico
        FOREIGN KEY (servico_id)
        REFERENCES servicos(id),

    CONSTRAINT uk_horario_barbeiro
        UNIQUE (
            barbeiro_id_ativo,
            data_agendamento,
            hora_agendamento
        )
);

-- 5. LANCAMENTOS
CREATE TABLE lancamentos (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    tipo ENUM('entrada', 'saida') NOT NULL,
    descricao VARCHAR(255) NOT NULL,
    valor DECIMAL(10,2) NOT NULL,
    data_lancamento DATE NOT NULL,

    agendamento_id BIGINT NULL,

    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_lancamento_agendamento
        FOREIGN KEY (agendamento_id)
        REFERENCES agendamentos(id)
);

-- VERIFICACAO
SHOW TABLES;

DESCRIBE usuarios;
DESCRIBE barbeiros;
DESCRIBE servicos;
DESCRIBE agendamentos;
DESCRIBE lancamentos;
