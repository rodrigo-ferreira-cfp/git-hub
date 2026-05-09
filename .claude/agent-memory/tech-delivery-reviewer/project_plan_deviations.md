---
name: Desvios do plano de desenvolvimento — Bitcoin Dashboard
description: Diferenças entre o plan.md original e o que foi implementado nas etapas 1–8
type: project
---

Revisão feita em 2026-05-04. Etapas 1–8 implementadas; Etapa 9 não concluída.

**Implementado corretamente:**
- Etapas 1–7: todas as features descritas foram entregues
- Responsividade mobile com media query em 768px

**Desvios identificados:**

1. Tabela (Etapa 8) — O plano especificava colunas "Data, Preço de Abertura, Preço de Fechamento, Variação (%)". O implementado tem apenas "Data, Preço (USD), Variação". Não há distinção entre abertura e fechamento — a API market_chart retorna apenas um preço por timestamp, não OHLC. A tabela também mostra até 30 linhas, não 10 como especificado no plano.

2. Gráfico anual (Etapa 6) — O plano mencionava "linha de média móvel de 30 dias (opcional)". Não foi implementada, o que é aceitável dado o "(opcional)" no plano.

3. Tabela sincroniza com gráfico principal — conforme o plano pede. Aprovado.

**How to apply:** Em futuras revisões, checar se a tabela evoluiu para incluir dados de abertura/fechamento (exigiria endpoint OHLC diferente da CoinGecko).
