# Audit — TASK-014-addImg

## Segurança

✓ Sem dados sensíveis expostos — nenhum token, senha ou chave nos arquivos criados ou modificados
✓ Rotas de upload protegidas por `auth` + `adminAuth` — usuários sem token ou sem perfil ADMIN não atingem o multer
✓ Validação de input no backend: fileFilter rejeita MIMEs fora de `image/jpeg`, `image/png`, `image/webp`; limite de 5 MB imposto pelo multer antes de gravar no disco
✓ Nome do arquivo gerado pelo backend (timestamp + random) — nenhum trecho do nome original do arquivo do cliente compõe o path salvo
✓ Arquivos servidos de diretório isolado (`backend/uploads/`) via `express.static` — sem acesso ao restante do filesystem
✓ Sem webhooks nesta task

## Escopo

✓ Sem funcionalidades fora da Spec — galeria, múltiplas imagens, compressão, CDN e exclusão automática não foram implementados
✓ Schema alterado dentro do aprovado: `ALTER TABLE viagens ADD COLUMN IF NOT EXISTS imagem VARCHAR(255) DEFAULT NULL`
✓ Nenhuma tabela nova criada além do que a Spec define

## Contratos da API

✓ Endpoints existentes (`GET /viagens`, `GET /viagens/:id`, `PATCH /viagens/:id/status`, rotas de assentos) não sofreram alteração de assinatura
✓ `POST /viagens` e `PUT /viagens/:id` continuam aceitando os mesmos campos obrigatórios — imagem é opcional e não quebra clientes que ainda enviem JSON sem arquivo

## Regras de negócio

✓ Uma imagem por viagem — coluna escalar, não array
✓ Edição sem nova imagem preserva a existente — confirmado nas duas queries do `editar`
✓ Viagem pode existir sem imagem — nullable, fallback no frontend

## Observação (não-bloqueante)

A validação de MIME type no fileFilter (`file.mimetype`) depende do header `Content-Type` enviado pelo cliente, que pode ser forjado. Verificação por magic bytes (ex.: `file-type` npm) eliminaria esse vetor. Para uma ferramenta de uso interno por administradores, o risco é baixo e está fora do escopo declarado, mas deve ser considerado se o sistema for exposto a uploads de usuários públicos.

## Resultado

APROVADO
