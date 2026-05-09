'use strict';

// ─────────────────────────────────────────────
// Etapa 3 — Conexão com a API CoinGecko
// ─────────────────────────────────────────────

const API = 'https://api.coingecko.com/api/v3';

// Instâncias dos gráficos (guardamos para poder atualizar sem recriar)
let graficoPeriodo = null;
let graficoAnual   = null;

// Busca o preço atual do Bitcoin em USD e BRL
async function fetchPrecoAtual() {
    const res = await fetch(
        `${API}/simple/price?ids=bitcoin&vs_currencies=usd,brl&include_24hr_change=true`
    );
    if (!res.ok) throw new Error('Falha ao buscar preço atual');
    return res.json();
}

// Busca o histórico de preços por número de dias (7, 30, 90, 365 ou "max")
async function fetchGraficoDias(days) {
    const parametro = days === 'max' ? 'days=max' : `days=${days}`;
    const res = await fetch(`${API}/coins/bitcoin/market_chart?vs_currency=usd&${parametro}`);
    if (!res.ok) throw new Error('Falha ao buscar histórico');
    return res.json();
}

// Busca o histórico de preços entre duas datas específicas
async function fetchGraficoPeriodo(inicio, fim) {
    const from = Math.floor(new Date(inicio).getTime() / 1000);
    const to   = Math.floor(new Date(`${fim}T23:59:59`).getTime() / 1000);
    const res  = await fetch(
        `${API}/coins/bitcoin/market_chart/range?vs_currency=usd&from=${from}&to=${to}`
    );
    if (!res.ok) throw new Error('Falha ao buscar período personalizado');
    return res.json();
}

// ─────────────────────────────────────────────
// Utilitários de formatação
// ─────────────────────────────────────────────

const formatUSD   = v => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v);
const formatBRL   = v => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);
const formatData  = ts => new Date(ts).toLocaleDateString('pt-BR');
const formatHora  = ts => new Date(ts).toLocaleString('pt-BR', { hour: '2-digit', minute: '2-digit' });

// ─────────────────────────────────────────────
// Etapa 4 — Cards de métricas
// ─────────────────────────────────────────────

function atualizarCards(dados) {
    const btc = dados.bitcoin;

    document.getElementById('preco-usd').textContent = formatUSD(btc.usd);
    document.getElementById('preco-brl').textContent = formatBRL(btc.brl);

    const pct = btc.usd_24h_change.toFixed(2);
    const elVariacao = document.getElementById('variacao-24h');
    elVariacao.textContent = `${pct >= 0 ? '+' : ''}${pct}%`;
    elVariacao.className = `card-valor ${parseFloat(pct) >= 0 ? 'positivo' : 'negativo'}`;

    document.getElementById('ultima-atualizacao').textContent =
        `Atualizado às ${formatHora(Date.now())}`;
}

// ─────────────────────────────────────────────
// Etapas 5 e 6 — Gráficos
// ─────────────────────────────────────────────

// Configuração visual padrão dos gráficos (mesma aparência para os dois)
function criarConfigGrafico(labels, precos, label) {
    return {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label,
                data: precos,
                borderColor: '#F7931A',
                backgroundColor: 'rgba(247, 147, 26, 0.08)',
                borderWidth: 2,
                fill: true,
                tension: 0.3,
                pointRadius: 0,
                pointHoverRadius: 5,
                pointHoverBackgroundColor: '#F7931A',
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { intersect: false, mode: 'index' },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1a1a1a',
                    borderColor: '#333',
                    borderWidth: 1,
                    titleColor: '#777',
                    bodyColor: '#f5f5f5',
                    padding: 12,
                    callbacks: {
                        label: ctx => `  ${formatUSD(ctx.raw)}`
                    }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#555', maxTicksLimit: 8, font: { size: 11 } },
                    grid:  { color: 'rgba(255,255,255,0.04)' },
                },
                y: {
                    ticks: {
                        color: '#555',
                        font: { size: 11 },
                        callback: v => '$' + Number(v).toLocaleString('en-US', { maximumFractionDigits: 0 })
                    },
                    grid: { color: 'rgba(255,255,255,0.04)' },
                }
            }
        }
    };
}

// Reduz a quantidade de pontos para no máximo 200 (performance)
function reduzirPontos(precos, max = 200) {
    const step = Math.max(1, Math.floor(precos.length / max));
    return precos.filter((_, i) => i % step === 0);
}

// Exibe o canvas e esconde o "Carregando..."
function exibirCanvas(canvasId, loadingId) {
    document.getElementById(loadingId).style.display = 'none';
    const canvas = document.getElementById(canvasId);
    canvas.style.display = 'block';
    return canvas;
}

// Renderiza (ou atualiza) o gráfico principal
function renderizarGraficoPeriodo(dados, label) {
    const pontos = reduzirPontos(dados.prices);
    const labels = pontos.map(p => formatData(p[0]));
    const precos = pontos.map(p => p[1]);

    const canvas = exibirCanvas('grafico-periodo', 'loading-periodo');

    if (graficoPeriodo) {
        graficoPeriodo.data.labels                    = labels;
        graficoPeriodo.data.datasets[0].data          = precos;
        graficoPeriodo.data.datasets[0].label         = label;
        graficoPeriodo.update('none');
        return;
    }

    graficoPeriodo = new Chart(canvas, criarConfigGrafico(labels, precos, label));
}

// Renderiza o gráfico anual fixo (criado apenas uma vez)
function renderizarGraficoAnual(dados) {
    const pontos = reduzirPontos(dados.prices);
    const labels = pontos.map(p => formatData(p[0]));
    const precos = pontos.map(p => p[1]);

    const canvas = exibirCanvas('grafico-anual', 'loading-anual');
    graficoAnual = new Chart(canvas, criarConfigGrafico(labels, precos, 'Preço (USD) — último ano'));
}

// ─────────────────────────────────────────────
// Etapa 8 — Tabela de dados históricos
// ─────────────────────────────────────────────

function renderizarTabela(dados) {
    // Agrupa os preços por dia (pega o último registro de cada dia)
    const porDia = new Map();
    dados.prices.forEach(([ts, preco]) => {
        porDia.set(formatData(ts), preco);
    });

    const dias  = [...porDia.entries()].reverse().slice(0, 30);
    const tbody = document.getElementById('tabela-corpo');

    if (dias.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" class="tabela-loading">Nenhum dado encontrado.</td></tr>';
        return;
    }

    tbody.innerHTML = dias.map(([dia, preco], i) => {
        const precoPrevio = dias[i + 1]?.[1];
        const variacao    = precoPrevio != null
            ? ((preco - precoPrevio) / precoPrevio * 100).toFixed(2)
            : null;

        const classe = variacao == null ? '' : (parseFloat(variacao) >= 0 ? 'positivo' : 'negativo');
        const texto  = variacao == null ? '--' : `${parseFloat(variacao) >= 0 ? '+' : ''}${variacao}%`;

        return `<tr>
            <td>${dia}</td>
            <td>${formatUSD(preco)}</td>
            <td class="${classe}">${texto}</td>
        </tr>`;
    }).join('');
}

// ─────────────────────────────────────────────
// Etapa 7 — Seletor de período
// ─────────────────────────────────────────────

// Carrega os dados do período e atualiza gráfico + tabela
async function carregarPeriodo(days, label, inicio = null, fim = null) {
    const loadingEl = document.getElementById('loading-periodo');
    const canvas    = document.getElementById('grafico-periodo');

    loadingEl.textContent = 'Carregando dados...';
    loadingEl.style.display = 'flex';
    canvas.style.display    = 'none';

    try {
        const dados = (inicio && fim)
            ? await fetchGraficoPeriodo(inicio, fim)
            : await fetchGraficoDias(days);

        renderizarGraficoPeriodo(dados, label);
        renderizarTabela(dados);
    } catch {
        loadingEl.textContent = 'Erro ao carregar. Verifique sua conexão e tente novamente.';
    }
}

function configurarEventos() {
    const botoes = document.querySelectorAll('.btn-periodo');
    const nomes  = {
        '7':   'Últimos 7 dias',
        '30':  'Últimos 30 dias',
        '90':  'Últimos 90 dias',
        '365': 'Último ano',
        'max': 'Histórico completo',
    };

    // Clique nos botões de período rápido
    botoes.forEach(btn => {
        btn.addEventListener('click', () => {
            botoes.forEach(b => b.classList.remove('ativo'));
            btn.classList.add('ativo');
            const d = btn.dataset.days;
            carregarPeriodo(d === 'max' ? 'max' : Number(d), nomes[d]);
        });
    });

    // Clique no botão "Aplicar" (período personalizado)
    document.getElementById('btn-aplicar').addEventListener('click', () => {
        const inicio = document.getElementById('data-inicio').value;
        const fim    = document.getElementById('data-fim').value;

        if (!inicio || !fim) {
            alert('Por favor, selecione as duas datas.');
            return;
        }
        if (new Date(inicio) > new Date(fim)) {
            alert('A data de início deve ser anterior à data de fim.');
            return;
        }

        botoes.forEach(b => b.classList.remove('ativo'));
        const label = `${new Date(inicio).toLocaleDateString('pt-BR')} → ${new Date(fim).toLocaleDateString('pt-BR')}`;
        carregarPeriodo(null, label, inicio, fim);
    });
}

// ─────────────────────────────────────────────
// Inicialização
// ─────────────────────────────────────────────

async function init() {
    // Preenche as datas padrão no seletor (hoje e 7 dias atrás)
    const hoje       = new Date();
    const seteDias   = new Date(hoje.getTime() - 7 * 24 * 60 * 60 * 1000);
    document.getElementById('data-fim').value   = hoje.toISOString().split('T')[0];
    document.getElementById('data-inicio').value = seteDias.toISOString().split('T')[0];

    configurarEventos();

    // Carrega os três blocos ao mesmo tempo para ser mais rápido
    const [resultPreco, resultAnual] = await Promise.allSettled([
        fetchPrecoAtual(),
        fetchGraficoDias(365),
        carregarPeriodo(7, 'Últimos 7 dias'),
    ]);

    if (resultPreco.status  === 'fulfilled') atualizarCards(resultPreco.value);
    if (resultAnual.status  === 'fulfilled') renderizarGraficoAnual(resultAnual.value);

    // Atualiza o preço automaticamente a cada 60 segundos
    setInterval(async () => {
        try {
            atualizarCards(await fetchPrecoAtual());
        } catch { /* ignora erros silenciosos no refresh */ }
    }, 60_000);
}

init();
