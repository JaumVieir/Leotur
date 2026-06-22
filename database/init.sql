-- LeoTur — inicialização do banco de dados
-- Execute este script para criar toda a estrutura base do zero

CREATE TABLE IF NOT EXISTS usuarios (
  id          SERIAL PRIMARY KEY,
  nome        VARCHAR(255) NOT NULL,
  email       VARCHAR(255) NOT NULL UNIQUE,
  cpf         VARCHAR(14)  NOT NULL UNIQUE,
  nascimento  DATE         NOT NULL,
  senha       VARCHAR(255) NOT NULL,
  perfil      VARCHAR(10)  NOT NULL CHECK (perfil IN ('USER', 'ADMIN')),
  criado_em   TIMESTAMP    DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS onibus (
  id              SERIAL PRIMARY KEY,
  identificador   VARCHAR(100) NOT NULL,
  placa           VARCHAR(10)  NOT NULL UNIQUE,
  marca           VARCHAR(100) NOT NULL,
  modelo          VARCHAR(100) NOT NULL,
  total_assentos  INTEGER      NOT NULL CHECK (total_assentos > 0),
  criado_em       TIMESTAMP    DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS assentos (
  id            SERIAL PRIMARY KEY,
  onibus_id     INTEGER     NOT NULL REFERENCES onibus(id),
  tipo          VARCHAR(50) NOT NULL,
  identificador VARCHAR(10) NOT NULL,
  criado_em     TIMESTAMP   DEFAULT NOW(),
  UNIQUE (onibus_id, identificador)
);

CREATE TABLE IF NOT EXISTS viagens (
  id          SERIAL PRIMARY KEY,
  onibus_id   INTEGER        NOT NULL REFERENCES onibus(id),
  origem      VARCHAR(255)   NOT NULL,
  destino     VARCHAR(255)   NOT NULL,
  data        DATE           NOT NULL,
  horario     TIME           NOT NULL,
  preco       NUMERIC(10, 2) NOT NULL,
  status      VARCHAR(20)    NOT NULL DEFAULT 'ATIVA'
                             CHECK (status IN ('ATIVA', 'PAUSADA', 'FINALIZADA', 'SUSPENSA', 'CANCELADA')),
  criado_em   TIMESTAMP      DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS logs_login (
  id          SERIAL PRIMARY KEY,
  usuario_id  INTEGER   NOT NULL REFERENCES usuarios(id),
  criado_em   TIMESTAMP DEFAULT NOW()
);
