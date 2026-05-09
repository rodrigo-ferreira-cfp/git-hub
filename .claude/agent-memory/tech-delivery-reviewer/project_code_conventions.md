---
name: Convenções de código — Bitcoin Dashboard
description: Padrões de estilo e nomenclatura observados no app.js e demais arquivos
type: project
---

Convenções observadas na primeira revisão (2026-05-04):

- 'use strict' declarado no topo do app.js
- Nomenclatura em português (nomes de funções, variáveis, comentários)
- Arrow functions para utilitários simples (formatUSD, formatBRL, formatData, formatHora)
- Uso consistente de const/let — nenhum uso de var detectado
- Separadores visuais com comentários "─────" para demarcar seções
- Funções async/await para chamadas de API
- Promise.allSettled() para carregar múltiplos dados em paralelo sem falha em cascata
- CSS com variáveis custom properties (--bitcoin, --fundo, --card, etc.)
- Classes CSS em português (ex: .seletor, .botoes-periodo, .secao-grafico)
- Sem console.log, sem código morto, sem TODO/FIXME identificados
- Sem credenciais ou API keys no código (API pública, sem autenticação)

**How to apply:** Manter nomenclatura em português e estrutura de seções comentadas em futuras adições ao app.js.
