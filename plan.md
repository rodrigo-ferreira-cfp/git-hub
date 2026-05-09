# Plano de Desenvolvimento — Bitcoin Dashboard

## Visão geral

Criar um painel web de uma página só (single-page) que mostra dados do Bitcoin de forma visual e interativa, sem precisar de servidor ou cadastro em nenhum serviço.

---

## Etapas de desenvolvimento

### Etapa 1 — Esqueleto da página (`index.html`)
> O que é: montar a "planta baixa" da casa antes de decorar.

- [ ] Criar `index.html` com estrutura semântica (header, main, sections)
- [ ] Linkar Chart.js via CDN
- [ ] Linkar `style.css` e `app.js`
- [ ] Criar os blocos visuais vazios (cards e áreas de gráfico)

**Resultado esperado:** Página abre no navegador, sem dados ainda, mas com layout visível.

---

### Etapa 2 — Estilo visual (`style.css`)
> O que é: pintar as paredes e escolher os móveis.

- [ ] Tema dark (fundo escuro, texto claro)
- [ ] Paleta de cores: preto `#0d0d0d`, laranja Bitcoin `#F7931A`, branco `#f5f5f5`
- [ ] Cards de métricas com sombra e bordas arredondadas
- [ ] Layout responsivo com CSS Grid e Flexbox
- [ ] Estilo do seletor de datas e botões de período

**Resultado esperado:** Página bonita e responsiva, ainda sem dados reais.

---

### Etapa 3 — Conexão com a API (`app.js` — parte 1)
> O que é: ligar a torneira — conectar a página à fonte de dados.

- [ ] Criar função `fetchPrecoAtual()` → busca preço em USD e BRL + variação 24h
- [ ] Criar função `fetchGrafico(days)` → busca histórico de preços por número de dias
- [ ] Criar função `fetchPeriodoCustom(dataInicio, dataFim)` → converte datas para Unix timestamp e busca
- [ ] Tratar erros de rede (mostrar mensagem amigável se a API falhar)
- [ ] Mostrar indicador de carregamento enquanto os dados chegam

**Resultado esperado:** Console do navegador mostrando os dados da API corretamente.

---

### Etapa 4 — Cards de métricas (`app.js` — parte 2)
> O que é: colocar os quadros de avisos na parede — informações rápidas e visíveis.

- [ ] Card: Preço atual em USD
- [ ] Card: Preço atual em BRL
- [ ] Card: Variação nas últimas 24h (verde se subiu, vermelho se caiu)
- [ ] Atualizar cards automaticamente a cada 60 segundos

**Resultado esperado:** Cards exibindo dados reais do Bitcoin em tempo real.

---

### Etapa 5 — Gráfico semanal (`app.js` — parte 3)
> O que é: montar o primeiro quadro gráfico — os últimos 7 dias do Bitcoin.

- [ ] Instanciar gráfico Chart.js do tipo `line` (linha)
- [ ] Eixo X: datas/horas dos últimos 7 dias
- [ ] Eixo Y: preço em USD
- [ ] Linha laranja com área sombreada abaixo
- [ ] Tooltip (balão ao passar o mouse) mostrando preço exato

**Resultado esperado:** Gráfico de linha interativo com dados dos últimos 7 dias.

---

### Etapa 6 — Gráfico anual (`app.js` — parte 4)
> O que é: ampliar a visão — o mesmo gráfico, mas mostrando o ano inteiro.

- [ ] Segundo gráfico Chart.js do tipo `line`
- [ ] Eixo X: meses do último ano
- [ ] Eixo Y: preço em USD
- [ ] Mesma paleta visual do gráfico semanal
- [ ] Linha de média móvel de 30 dias (opcional, como referência visual)

**Resultado esperado:** Gráfico de linha com variação do Bitcoin nos últimos 365 dias.

---

### Etapa 7 — Seletor de período interativo (`app.js` — parte 5)
> O que é: dar ao usuário o controle remoto — ele escolhe o período que quer ver.

- [ ] Botões de atalho: `7D` / `30D` / `90D` / `1A` / `Máx`
- [ ] Campos de data início e data fim (input type="date")
- [ ] Botão "Aplicar" que dispara nova busca na API
- [ ] Atualizar o gráfico principal com os dados do período selecionado
- [ ] Destacar visualmente o botão/período ativo

**Resultado esperado:** Usuário consegue navegar pelo histórico do Bitcoin em qualquer período.

---

### Etapa 8 — Tabela de dados históricos
> O que é: listar os dados em tabela, como um extrato bancário, para quem prefere números.

- [ ] Tabela com colunas: Data, Preço de Abertura, Preço de Fechamento, Variação (%)
- [ ] Colorir variação: verde positivo, vermelho negativo
- [ ] Scroll interno na tabela (máximo 10 linhas visíveis por vez)
- [ ] Sincronizar com o período selecionado no seletor

**Resultado esperado:** Tabela abaixo dos gráficos com dados do período selecionado.

---

### Etapa 9 — Revisão e polimento final
> O que é: dar o acabamento — revisar tudo antes de considerar pronto.

- [ ] Testar em Chrome, Firefox e Safari
- [ ] Testar em tela de celular (responsividade)
- [ ] Verificar se todos os estados de erro estão tratados
- [ ] Garantir que a página carrega em menos de 3 segundos
- [ ] Revisar código removendo qualquer duplicação desnecessária

**Resultado esperado:** Dashboard completo, funcional e polido.

---

## Resumo visual do que o dashboard terá

```
┌─────────────────────────────────────────────────┐
│  🟠 Bitcoin Dashboard                           │
├───────────┬───────────┬───────────┬─────────────┤
│ Preço USD │ Preço BRL │ Var. 24h  │ Últ. update │
├───────────┴───────────┴───────────┴─────────────┤
│  [7D] [30D] [90D] [1A] [Máx]  📅 ____ até ____  │
├─────────────────────────────────────────────────┤
│                                                 │
│         GRÁFICO SEMANAL (linha)                 │
│                                                 │
├─────────────────────────────────────────────────┤
│                                                 │
│         GRÁFICO ANUAL (linha)                   │
│                                                 │
├─────────────────────────────────────────────────┤
│  Data       │ Abertura  │ Fechamento │ Variação  │
│  01/05/2026 │ $95.000   │ $96.200    │ +1,26% ✅ │
│  ...        │ ...       │ ...        │ ...       │
└─────────────────────────────────────────────────┘
```

---

## Ordem de prioridade

1. Etapas 1–4: Base funcional (página + API + cards)
2. Etapas 5–6: Gráficos principais
3. Etapa 7: Seletor interativo
4. Etapas 8–9: Tabela + polimento

---

## O que NÃO está no escopo (para não complicar)

- Login ou autenticação
- Outras criptomoedas
- Comparação entre moedas
- Notificações de preço
- Deploy em servidor (basta abrir o `.html` localmente)
