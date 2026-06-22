# Discovery — TASK-016-ajustarDetal

## Objetivo

Corrigir overflow horizontal e scroll desnecessário na página de Detalhes da Viagem (`DetalhesViagem.jsx`), especificamente no layout de 3 colunas e no componente gráfico do seletor de assentos.

---

## Páginas afetadas

| Página | Componente | Relevância |
|---|---|---|
| `DetalhesViagem.jsx` | `.detalhe-body` (grid 3 colunas) + `SeletorAssentos` | Principal — causa direta do overflow |
| `ViagensPublicas.jsx` | `.viagens-hero` + `.viagens-filtros-card` | Verificar — sem `overflow-x: hidden` no root |

---

## Estado atual — causas identificadas

### 1. `.detalhe-body` sem breakpoint intermediário

```css
.detalhe-body {
  max-width: 1100px;
  display: grid;
  grid-template-columns: 1fr 1fr 280px;  /* 3 colunas fixas */
  gap: 1.5rem;
  padding: 2rem;
}
```

O grid colapsa para 1 coluna apenas em `@media (max-width: 767px)`. Em viewports entre 768px e ~950px, as 3 colunas ficam estreitas demais:

| Viewport | Largura útil (descontando padding 64px) | Coluna `1fr` resultante |
|---|---|---|
| 768px | ~704px | ≈ (704 - 48gap - 280) / 2 = **188px** |
| 900px | ~836px | ≈ (836 - 48gap - 280) / 2 = **254px** |

Com 188px de coluna, o `.seletor-onibus` de ônibus CONVENCIONAL (≈212px) já transborda.

---

### 2. `.seletor-onibus` com `display: inline-block`

```css
.seletor-onibus {
  display: inline-block;   /* não respeita largura da coluna do grid */
  min-width: 200px;
  padding: 1.5rem 1rem;
}
```

`inline-block` cresce até o tamanho do seu conteúdo, ignorando os limites da célula do grid pai. Para ônibus com mais assentos, o bloco pode exceder a coluna, causando overflow horizontal na página inteira.

Larguras mínimas do seletor por tipo de ônibus (estimativa):

| Tipo | Assentos/linha | Largura mínima estimada |
|---|---|---|
| CONVENCIONAL / EXECUTIVO | 2+2 | ≈212px |
| SEMI_LEITO | 2+2 | ≈212px |
| LEITO | 2+1 | ≈168px |
| LEITO_CAMA | 1+1 | ≈116px |

---

### 3. Wrapper inline do SeletorAssentos no JSX

Em `DetalhesViagem.jsx`, quando o seletor está ativo, o wrapper é:

```jsx
<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
  <SeletorAssentos ... />
</div>
```

`alignItems: 'center'` centraliza horizontalmente, mas não impede que o `.seletor-onibus` interno transborde se for mais largo que o container.

---

### 4. Ausência de `overflow-x: hidden` no root público

`.viagens-publicas` não tem `overflow-x: hidden`. Qualquer elemento filho que transborde empurra o layout horizontal e cria scroll lateral visível para o usuário.

---

## Arquivos impactados

| Arquivo | O que muda |
|---|---|
| `frontend/src/index.css` | Adicionar breakpoint intermediário para `.detalhe-body`; corrigir `.seletor-onibus` |
| `frontend/src/components/SeletorAssentos/SeletorAssentos.css` | Corrigir `display: inline-block` do `.seletor-onibus` |

---

## Não impactado

- Backend
- Banco de dados
- Lógica dos componentes JSX (sem alteração de estado ou handlers)
- Funcionalidade do seletor de assentos
- Conteúdo visual das páginas

---

## Fora do Escopo

- Refatorar o layout da página para uma arquitetura diferente
- Alterar o número de colunas do grid em desktop (1100px+)
- Alterar o design visual dos assentos
- Alterar ViagensPublicas além de verificação de overflow-x
