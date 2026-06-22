CREATE TABLE IF NOT EXISTS viagem_assentos (
  id SERIAL PRIMARY KEY,
  viagem_id INTEGER NOT NULL REFERENCES viagens(id),
  numero INTEGER NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'LIVRE'
    CHECK (status IN ('LIVRE','OCUPADO','BLOQUEADO','RESERVADO')),
  criado_em TIMESTAMP DEFAULT NOW(),
  UNIQUE (viagem_id, numero)
);
