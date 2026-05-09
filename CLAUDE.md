# CLAUDE.md — Bitcoin Dashboard

## O que é esse projeto?

Um dashboard (painel de controle) web em HTML puro que exibe dados do Bitcoin em tempo real e histórico, usando a API gratuita do CoinGecko. Não requer servidor, login ou infraestrutura — basta abrir o arquivo `index.html` no navegador.

---

## Stack escolhida

| Tecnologia | Função | Por quê? |
|---|---|---|
| HTML5 + CSS3 | Estrutura e visual da página | Base de toda página web |
| JavaScript (Vanilla) | Lógica e chamadas de API | Sem dependências extras, roda em qualquer lugar |
| [Chart.js](https://www.chartjs.org/) | Gráficos interativos | Gratuito, simples, ótima documentação |
| [CoinGecko API](https://www.coingecko.com/api/documentation) | Dados do Bitcoin | Gratuita, sem autenticação, confiável |

---

## Estrutura de arquivos

```
/
├── index.html        ← Página principal (único arquivo obrigatório)
├── style.css         ← Estilos visuais separados para facilitar manutenção
├── app.js            ← Toda a lógica JavaScript separada
├── CLAUDE.md         ← Este arquivo (contexto para o Claude)
└── plan.md           ← Plano de desenvolvimento
```

---

## APIs utilizadas

Base URL: `https://api.coingecko.com/api/v3`

| Endpoint | Uso | Limite gratuito |
|---|---|---|
| `/simple/price?ids=bitcoin&vs_currencies=usd,brl&include_24hr_change=true` | Preço atual + variação 24h | 30 req/min |
| `/coins/bitcoin/market_chart?vs_currency=usd&days=7` | Gráfico semanal | 30 req/min |
| `/coins/bitcoin/market_chart?vs_currency=usd&days=365` | Gráfico anual | 30 req/min |
| `/coins/bitcoin/market_chart/range?vs_currency=usd&from={unix}&to={unix}` | Período personalizado | 30 req/min |

---

## Regras de desenvolvimento

- Sem frameworks (React, Vue, Angular) — HTML/CSS/JS puro
- Sem bibliotecas além do Chart.js (via CDN)
- Sem backend, sem banco de dados, sem servidor
- Todo o código deve rodar abrindo `index.html` diretamente no navegador
- Cores e tema: dark mode, paleta laranja/dourado (identidade visual do Bitcoin)
- Responsivo: funcionar bem em telas de desktop e celular
- Comentários no código apenas quando a lógica não for óbvia

---

## Comportamento esperado do Claude neste projeto

- Comunicar-se sempre em português
- Explicar cada etapa como se o usuário tivesse 15 anos
- Não adicionar features além do que está no plano
- Não criar abstrações desnecessárias — código direto e legível
- Testar mentalmente o fluxo antes de declarar algo como pronto
