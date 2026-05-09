---
name: Funções críticas — Bitcoin Dashboard
description: Funções que devem ter cobertura de teste mínima em futuras iterações
type: project
---

Funções críticas identificadas na primeira revisão (2026-05-04):

1. fetchPrecoAtual() — busca preço atual em USD, BRL e variação 24h
2. fetchGraficoDias(days) — busca histórico por número de dias (7, 30, 90, 365, "max")
3. fetchGraficoPeriodo(inicio, fim) — converte datas para Unix e busca período personalizado
4. atualizarCards(dados) — atualiza os três cards de métricas na tela
5. renderizarTabela(dados) — agrupa preços por dia e renderiza a tabela de histórico
6. reduzirPontos(precos, max) — reduz array para no máximo 200 pontos (performance)
7. formatUSD / formatBRL / formatData / formatHora — utilitários de formatação
8. carregarPeriodo() — orquestra fetch + renderização + estados de loading/erro

Casos de teste que deveriam existir:
- Formatação correta de valores em USD e BRL
- Validação de datas no seletor (início > fim deve rejeitar)
- Comportamento de reduzirPontos com arrays menores que o limite
- Comportamento de renderizarTabela com dados vazios
- Tratamento de erro quando a API retorna status != 200

**Why:** Projeto sem nenhum arquivo de teste automatizado na primeira entrega.
**How to apply:** Se testes forem adicionados futuramente, priorizar estas funções.
