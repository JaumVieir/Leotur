CREATE TABLE IF NOT EXISTS reservas (
  id                SERIAL PRIMARY KEY,
  usuario_id        INTEGER        NOT NULL REFERENCES usuarios(id),
  viagem_id         INTEGER        NOT NULL REFERENCES viagens(id),
  status            VARCHAR(20)    NOT NULL DEFAULT 'PENDENTE'
                                   CHECK (status IN ('PENDENTE','PAGA','CANCELADA','ESTORNADA')),
  total_passageiros INTEGER        NOT NULL,
  valor_total       NUMERIC(10,2)  NOT NULL,
  criado_em         TIMESTAMP      DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reserva_assentos (
  id          SERIAL  PRIMARY KEY,
  reserva_id  INTEGER NOT NULL REFERENCES reservas(id),
  numero      INTEGER NOT NULL
);
