CREATE SCHEMA IF NOT EXISTS pd_pesquisa;

DROP TYPE IF EXISTS pd_pesquisa.cargos CASCADE;
DROP TYPE IF EXISTS pd_pesquisa.tipo_proposta CASCADE;
DROP TYPE IF EXISTS pd_pesquisa.tipo_status CASCADE;

CREATE TYPE pd_pesquisa.cargos AS ENUM ('estudante', 'professor');
CREATE TYPE pd_pesquisa.tipo_proposta AS ENUM ('oferta', 'iniciativa');
CREATE TYPE pd_pesquisa.tipo_status AS ENUM ('aberto', 'finalizado', 'em_progresso');

CREATE TABLE IF NOT EXISTS pd_pesquisa.usuarios (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(256) NOT NULL,
    email VARCHAR(256) UNIQUE NOT NULL,
    senha VARCHAR(64) NOT NULL,
    cargo pd_pesquisa.cargos NOT NULL,
    lattes_url VARCHAR(256) -- Removida a vírgula extra aqui
);

CREATE TABLE IF NOT EXISTS pd_pesquisa.areas_conhecimento (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(128) NOT NULL UNIQUE,
    slug VARCHAR(128) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS pd_pesquisa.propostas (
    id SERIAL PRIMARY KEY,
    id_autor INT REFERENCES pd_pesquisa.usuarios(id),
    tipo_proposta pd_pesquisa.tipo_proposta NOT NULL, 
    titulo VARCHAR(128) NOT NULL,
    descricao TEXT NOT NULL,
    requerimentos TEXT,
    area_pesquisa VARCHAR(128) REFERENCES pd_pesquisa.areas_conhecimento(slug),
    status pd_pesquisa.tipo_status DEFAULT 'aberto',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserção de dados
INSERT INTO pd_pesquisa.areas_conhecimento (nome, slug) VALUES
('Inteligência Artificial', 'inteligencia-artificial'),
('Ciência de Dados', 'ciencia-de-dados'),
('Engenharia de Software', 'engenharia-de-software'),
('Redes de Computadores', 'redes-de-computadores'),
('Segurança da Informação', 'seguranca-da-informacao'),
('Sistemas Embarcados', 'sistemas-embarcados'),
('Computação Gráfica', 'computacao-grafica'),
('Interação Humano-Computador', 'interacao-humano-computador'),
('Banco de Dados', 'banco-de-dados'),
('Computação em Nuvem', 'computacao-em-nuvem')
ON CONFLICT (slug) DO NOTHING; -- Boa prática para scripts re-executáveis