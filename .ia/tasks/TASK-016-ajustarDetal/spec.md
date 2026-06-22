# Spec — TASK-016-ajustarDetal

## 1. Backend

Nenhuma alteração.

---

## 2. Frontend — apenas CSS

### 2.1 Alterar — `frontend/src/components/SeletorAssentos/SeletorAssentos.css`

#### `.seletor-onibus` — corrigir overflow de bloco inline

**Antes:**
```css
.seletor-onibus {
  background: #f8fafc;
  border: 2px solid #e2e8f0;
  border-radius: 16px;
  padding: 1.5rem 1rem;
  display: inline-block;
  min-width: 200px;
}
```

**Depois:**
```css
.seletor-onibus {
  background: #f8fafc;
  border: 2px solid #e2e8f0;
  border-radius: 16px;
  padding: 1.5rem 1rem;
  display: block;
  width: fit-content;
  max-width: 100%;
  min-width: 200px;
}
```

**Por quê:** `display: inline-block` cresce até o tamanho do conteúdo sem respeitar os limites da célula do grid pai. `display: block` com `width: fit-content` mantém o comportamento de "tamanho pelo conteúdo", e `max-width: 100%` impede que ultrapasse a largura do container.

---

### 2.2 Alterar — `frontend/src/index.css`

#### A) Adicionar `min-width: 0` nos filhos do grid `.detalhe-body`

Adicionar imediatamente após a declaração de `.detalhe-body`:

```css
.detalhe-body > * {
  min-width: 0;
}
```

**Por quê:** Por padrão, grid items têm `min-width: auto`, o que permite que o conteúdo interno force a coluna a crescer além do track `1fr` definido. `min-width: 0` remove esse comportamento e garante que cada célula respeite sua largura alocada.

---

#### B) Adicionar breakpoint intermediário (768px – 1024px)

Adicionar novo bloco `@media` antes do bloco `@media (max-width: 767px)` existente:

```css
@media (min-width: 768px) and (max-width: 1024px) {
  .detalhe-body {
    grid-template-columns: 1fr 280px;
  }

  .detalhe-booking-card {
    grid-row: 1 / 3;
    grid-column: 2;
  }
}
```

**Layout resultante em tablet (768px–1024px):**

```
┌─────────────────────┬──────────────┐
│  imagem / seletor   │              │
│       (1fr)         │  booking     │
├─────────────────────│  card        │
│    info card        │  (280px)     │
│       (1fr)         │              │
└─────────────────────┴──────────────┘
```

- Col 1 (`1fr`): imagem/seletor em row 1, info card em row 2
- Col 2 (`280px`): booking card fixo na direita, spanning rows 1–2
- Ao contrário de colapsar tudo para 1 coluna, o card de reserva permanece visível à direita

**Layout desktop (≥1025px):** sem alteração — `1fr 1fr 280px` (3 colunas)

**Layout mobile (≤767px):** sem alteração — `1fr` (1 coluna, `order: -1` no booking card)

---

## 3. Arquivos Alterados

| Arquivo | Mudança |
|---|---|
| `frontend/src/components/SeletorAssentos/SeletorAssentos.css` | `.seletor-onibus`: `display: block; width: fit-content; max-width: 100%` |
| `frontend/src/index.css` | `.detalhe-body > * { min-width: 0 }` + breakpoint `768px–1024px` |

---

## 4. Sem alterações

- Nenhum arquivo JSX
- Nenhuma lógica de componente
- Nenhuma rota, service ou controller
- Layout mobile e desktop existentes preservados
