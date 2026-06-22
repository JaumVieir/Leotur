# Acceptance — TASK-002 Banco Inicial

## US-01 — Conexão backend com o banco de dados

✓ Módulo de conexão em `backend/src/db/index.js`
✓ Usa variáveis de ambiente: DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME
✓ Erro de conexão logado via `.catch`
✓ Conexão não aberta em arquivos de rota
✓ Conexão testada e funcionando com banco Railway

---

## US-02 — Tabela `usuarios`

✓ Tabela existe no banco
✓ Campos: id, nome, email, cpf, nascimento, senha, perfil, criado_em
✓ `email` UNIQUE
✓ `cpf` UNIQUE, VARCHAR(14)
✓ `nascimento` DATE NOT NULL
✓ `perfil` CHECK IN ('USER', 'ADMIN')
✓ `id` SERIAL PRIMARY KEY

---

## US-03 — Tabela `onibus`

✓ Tabela existe no banco
✓ Campos: id, identificador, placa, marca, modelo, total_assentos, criado_em
✓ `placa` UNIQUE
✓ `total_assentos` CHECK > 0
✓ `id` SERIAL PRIMARY KEY

---

## US-04 — Tabela `viagens`

✓ Tabela existe no banco
✓ Campos: id, onibus_id, origem, destino, data, horario, preco, status, criado_em
✓ `onibus_id` FK → `onibus.id`
✓ `status` CHECK IN ('ATIVA','PAUSADA','FINALIZADA','SUSPENSA','CANCELADA')
✓ `status` DEFAULT 'ATIVA'
✓ `preco` NUMERIC
✓ `id` SERIAL PRIMARY KEY

---

## Spec — Tabela `assentos`

✓ Tabela existe no banco
✓ Campos: id, onibus_id, tipo, identificador, criado_em
✓ `onibus_id` FK → `onibus.id`
✓ UNIQUE composto `(onibus_id, identificador)`
✓ `id` SERIAL PRIMARY KEY

---

## US-05 — Script SQL executável

✓ `database/init.sql` existe
✓ Ordem correta: usuarios → onibus → assentos → viagens
✓ Usa `CREATE TABLE IF NOT EXISTS`
✓ Executado com sucesso no banco Railway sem erros

---

## Aderência à Spec

✓ Nenhum endpoint criado
✓ Frontend não alterado
✓ Nenhuma tabela além das 4 definidas
✓ Nenhum seed ou procedure criado
✓ Nenhuma credencial exposta em código
