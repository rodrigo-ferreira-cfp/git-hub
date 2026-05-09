---
name: Padrões de tratamento de erro — Bitcoin Dashboard
description: Como erros de API e estados de falha são tratados neste projeto
type: project
---

Padrão adotado no projeto para tratamento de erros:

- As funções fetch (fetchPrecoAtual, fetchGraficoDias, fetchGraficoPeriodo) lançam exceções via `throw new Error(...)` quando `res.ok` é false.
- A função `carregarPeriodo()` usa try/catch e exibe mensagem de erro dentro do próprio elemento `.loading` no DOM (loadingEl.textContent), substituindo o texto "Carregando dados..." por "Erro ao carregar. Verifique sua conexão e tente novamente."
- O loop de atualização automática (setInterval a cada 60s) usa try/catch com catch vazio intencional — erros silenciosos no refresh são ignorados por design.
- As funções `fetchPrecoAtual` e `fetchGraficoDias(365)` são chamadas via Promise.allSettled() na inicialização; falhas individuais não quebram o restante da página.
- NÃO existe tratamento de erro para o caso de a API retornar dados com estrutura inesperada (ex: dados.prices undefined) — isso causa exceção não tratada.

**Why:** Projeto sem backend, qualquer erro vem da API externa (CoinGecko) ou de rede.

**How to apply:** Em futuras revisões, verificar especialmente se dados.prices é validado antes de .forEach/.map, e se erros do bloco anual e de cards são comunicados ao usuário.
