<script>
  import { onMount } from 'svelte';
  import Reveal from 'reveal.js';
  import 'reveal.js/dist/reveal.css';

  let deckEl;

  onMount(() => {
    const deck = new Reveal(deckEl, {
      hash: true,
      controls: true,
      progress: true,
      center: false,
      transition: 'slide',
      backgroundTransition: 'fade',
      width: 1280,
      height: 720,
      margin: 0,
      minScale: 0.2,
      maxScale: 2.0,
    });
    deck.initialize();
  });
</script>

<div class="reveal" bind:this={deckEl}>
  <div class="slides">

    <!-- ============================================
         SLIDE 0: TÍTULO (Minimalista)
         ============================================ -->
    <section data-background="#06060f">
      <div class="hero-landing">
        <!-- Animated SVG Route Map Background -->
        <svg class="route-svg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="routeGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#6c63ff" stop-opacity="0.3"/>
              <stop offset="100%" stop-color="#00d4aa" stop-opacity="0.1"/>
            </linearGradient>
            <linearGradient id="routeGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#00d4aa" stop-opacity="0.25"/>
              <stop offset="100%" stop-color="#6c63ff" stop-opacity="0.08"/>
            </linearGradient>
            <linearGradient id="routeGrad3" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#8b83ff" stop-opacity="0.2"/>
              <stop offset="100%" stop-color="#00d4aa" stop-opacity="0.15"/>
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <filter id="glowStrong">
              <feGaussianBlur stdDeviation="6" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          <!-- Route paths (curved lines like a transit map) -->
          <path d="M-20,180 Q200,160 350,280 T640,320 T950,200 T1300,260" stroke="url(#routeGrad1)" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.6"/>
          <path d="M-20,400 Q180,350 320,420 T600,380 T880,450 T1300,390" stroke="url(#routeGrad2)" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.5"/>
          <path d="M-20,560 Q250,520 400,580 T720,540 T1000,600 T1300,550" stroke="url(#routeGrad3)" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.4"/>
          <path d="M200,-20 Q220,150 300,280 T350,500 T280,740" stroke="url(#routeGrad2)" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.35"/>
          <path d="M640,-20 Q620,120 660,280 T640,460 T680,740" stroke="url(#routeGrad1)" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.3"/>
          <path d="M1050,-20 Q1020,180 1080,320 T1040,520 T1060,740" stroke="url(#routeGrad3)" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.3"/>

          <!-- Static station dots (intersections) -->
          <circle cx="350" cy="280" r="5" fill="#6c63ff" opacity="0.5" filter="url(#glow)"/>
          <circle cx="640" cy="320" r="5" fill="#00d4aa" opacity="0.5" filter="url(#glow)"/>
          <circle cx="950" cy="200" r="4" fill="#6c63ff" opacity="0.4" filter="url(#glow)"/>
          <circle cx="320" cy="420" r="4" fill="#00d4aa" opacity="0.4" filter="url(#glow)"/>
          <circle cx="600" cy="380" r="5" fill="#8b83ff" opacity="0.4" filter="url(#glow)"/>
          <circle cx="880" cy="450" r="4" fill="#00d4aa" opacity="0.35" filter="url(#glow)"/>
          <circle cx="400" cy="580" r="4" fill="#6c63ff" opacity="0.35" filter="url(#glow)"/>
          <circle cx="720" cy="540" r="4" fill="#00d4aa" opacity="0.3" filter="url(#glow)"/>
          <circle cx="300" cy="280" r="3" fill="#8b83ff" opacity="0.3"/>
          <circle cx="200" cy="170" r="3" fill="#00d4aa" opacity="0.3"/>
          <circle cx="1050" cy="320" r="3" fill="#6c63ff" opacity="0.3"/>
          <circle cx="660" cy="280" r="3" fill="#00d4aa" opacity="0.25"/>

          <!-- Pulsing station dots (key nodes) -->
          <circle cx="350" cy="280" r="5" fill="none" stroke="#6c63ff" stroke-width="1" opacity="0.6">
            <animate attributeName="r" values="5;18;5" dur="3s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.6;0;0.6" dur="3s" repeatCount="indefinite"/>
          </circle>
          <circle cx="640" cy="320" r="5" fill="none" stroke="#00d4aa" stroke-width="1" opacity="0.5">
            <animate attributeName="r" values="5;22;5" dur="4s" repeatCount="indefinite" begin="1s"/>
            <animate attributeName="opacity" values="0.5;0;0.5" dur="4s" repeatCount="indefinite" begin="1s"/>
          </circle>
          <circle cx="600" cy="380" r="5" fill="none" stroke="#8b83ff" stroke-width="1" opacity="0.4">
            <animate attributeName="r" values="4;16;4" dur="3.5s" repeatCount="indefinite" begin="2s"/>
            <animate attributeName="opacity" values="0.4;0;0.4" dur="3.5s" repeatCount="indefinite" begin="2s"/>
          </circle>
          <circle cx="950" cy="200" r="4" fill="none" stroke="#00d4aa" stroke-width="1" opacity="0.4">
            <animate attributeName="r" values="4;14;4" dur="3s" repeatCount="indefinite" begin="0.5s"/>
            <animate attributeName="opacity" values="0.4;0;0.4" dur="3s" repeatCount="indefinite" begin="0.5s"/>
          </circle>

          <!-- Traveling dots along route 1 -->
          <circle r="3" fill="#6c63ff" filter="url(#glowStrong)" opacity="0.9">
            <animateMotion dur="8s" repeatCount="indefinite" path="M-20,180 Q200,160 350,280 T640,320 T950,200 T1300,260"/>
          </circle>
          <circle r="2.5" fill="#00d4aa" filter="url(#glowStrong)" opacity="0.8">
            <animateMotion dur="10s" repeatCount="indefinite" begin="3s" path="M-20,400 Q180,350 320,420 T600,380 T880,450 T1300,390"/>
          </circle>
          <circle r="2" fill="#8b83ff" filter="url(#glow)" opacity="0.7">
            <animateMotion dur="12s" repeatCount="indefinite" begin="1.5s" path="M-20,560 Q250,520 400,580 T720,540 T1000,600 T1300,550"/>
          </circle>
          <!-- Traveling dots along vertical routes -->
          <circle r="2" fill="#00d4aa" filter="url(#glow)" opacity="0.7">
            <animateMotion dur="9s" repeatCount="indefinite" begin="2s" path="M200,-20 Q220,150 300,280 T350,500 T280,740"/>
          </circle>
          <circle r="2.5" fill="#6c63ff" filter="url(#glow)" opacity="0.6">
            <animateMotion dur="11s" repeatCount="indefinite" begin="4s" path="M640,-20 Q620,120 660,280 T640,460 T680,740"/>
          </circle>

          <!-- Small ambient dots scattered -->
          <circle cx="120" cy="100" r="1.5" fill="#6c63ff" opacity="0.2">
            <animate attributeName="opacity" values="0.1;0.3;0.1" dur="4s" repeatCount="indefinite"/>
          </circle>
          <circle cx="480" cy="150" r="1.5" fill="#00d4aa" opacity="0.2">
            <animate attributeName="opacity" values="0.15;0.35;0.15" dur="5s" repeatCount="indefinite" begin="1s"/>
          </circle>
          <circle cx="820" cy="120" r="1.5" fill="#8b83ff" opacity="0.15">
            <animate attributeName="opacity" values="0.1;0.25;0.1" dur="3.5s" repeatCount="indefinite" begin="2s"/>
          </circle>
          <circle cx="1100" cy="160" r="1.5" fill="#00d4aa" opacity="0.2">
            <animate attributeName="opacity" values="0.1;0.3;0.1" dur="4.5s" repeatCount="indefinite" begin="0.5s"/>
          </circle>
          <circle cx="160" cy="650" r="1.5" fill="#6c63ff" opacity="0.15">
            <animate attributeName="opacity" values="0.1;0.25;0.1" dur="5s" repeatCount="indefinite" begin="3s"/>
          </circle>
          <circle cx="500" cy="660" r="1.5" fill="#00d4aa" opacity="0.2">
            <animate attributeName="opacity" values="0.15;0.3;0.15" dur="4s" repeatCount="indefinite" begin="1.5s"/>
          </circle>
          <circle cx="900" cy="630" r="1.5" fill="#8b83ff" opacity="0.15">
            <animate attributeName="opacity" values="0.1;0.2;0.1" dur="6s" repeatCount="indefinite"/>
          </circle>
          <circle cx="1150" cy="500" r="1.5" fill="#6c63ff" opacity="0.15">
            <animate attributeName="opacity" values="0.1;0.25;0.1" dur="3s" repeatCount="indefinite" begin="2.5s"/>
          </circle>
        </svg>

        <!-- Brand Name -->
        <h1 class="hero-title">Rota<span class="hero-title-accent">Fixa</span></h1>
      </div>
    </section>

    <!-- ============================================
         SLIDE 1: O PROBLEMA
         ============================================ -->
    <section data-background="var(--bg-dark)">
      <span class="section-tag seg">🚨 O Problema</span>
      <h2>Dores reais de <span class="highlight-danger">milhões</span> de brasileiros</h2>
      <p class="slide-subtitle">O RotaFixa nasce para resolver frustrações diárias tanto de passageiros quanto de motoristas.</p>
      <div class="grid-2">
        <div class="glass-card">
          <div class="card-icon red">🚌</div>
          <div class="card-title">Passageiros</div>
          <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px;">
            <span class="pain-pill passenger">🤦 Ônibus lotados</span>
            <span class="pain-pill passenger">💸 Tarifas dinâmicas</span>
            <span class="pain-pill passenger">⏰ Atrasos constantes</span>
            <span class="pain-pill passenger">😰 Estresse matinal</span>
            <span class="pain-pill passenger">🎰 Roleta-russa de preços</span>
          </div>
        </div>
        <div class="glass-card">
          <div class="card-icon purple">🚗</div>
          <div class="card-title">Motoristas</div>
          <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px;">
            <span class="pain-pill driver">📉 Insegurança financeira</span>
            <span class="pain-pill driver">🫠 Calotes de passageiros</span>
            <span class="pain-pill driver">⏳ Ociosidade entre corridas</span>
            <span class="pain-pill driver">😓 Exaustão na "caça"</span>
            <span class="pain-pill driver">🔄 Rodar vazio</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         SLIDE 2: SEGMENTAÇÃO – GEOGRÁFICA & DEMOGRÁFICA
         ============================================ -->
    <section data-background="var(--bg-dark)">
      <span class="section-tag seg">📊 Tópico 1 — Segmentação de Mercado</span>
      <h2>Geográfica & Demográfica</h2>
      <p class="slide-subtitle">Entender exatamente quem é o público para direcionar esforços com precisão.</p>
      <div class="grid-2">
        <div class="glass-card">
          <div class="card-icon green">🗺️</div>
          <div class="card-title">Segmentação Geográfica</div>
          <div class="card-text">
            <p style="margin-bottom: 10px; font-size: 0.88em;">
              <span class="highlight">Grandes e médias cidades</span> com trânsito intenso e transporte público deficiente.
            </p>
            <p style="font-size: 0.88em;">
              Foco em <span class="highlight">corredores de deslocamento</span>: rotas ligando bairros residenciais e cidades-dormitório
              a <span class="highlight-purple">polos empresariais</span>, distritos industriais, centros comerciais e universidades.
            </p>
          </div>
        </div>
        <div class="glass-card">
          <div class="card-icon purple">👥</div>
          <div class="card-title">Segmentação Demográfica</div>
          <div class="card-text">
            <div class="segment-pill">
              <span class="segment-emoji">🎂</span>
              <div class="segment-info">
                <h4>Idade: 18 a 60 anos</h4>
                <p>Estudantes universitários e população economicamente ativa</p>
              </div>
            </div>
            <div class="segment-pill">
              <span class="segment-emoji">💰</span>
              <div class="segment-info">
                <h4>Renda: Classes B, C e D</h4>
                <p><strong>C/D:</strong> Plano Conjunto · <strong>B/C:</strong> Plano Individual</p>
              </div>
            </div>
            <div class="segment-pill">
              <span class="segment-emoji">💼</span>
              <div class="segment-info">
                <h4>Ocupação</h4>
                <p>CLT com horário fixo, universitários, funcionários públicos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         SLIDE 3: SEGMENTAÇÃO – PSICOGRÁFICA & COMPORTAMENTAL
         ============================================ -->
    <section data-background="var(--bg-dark)">
      <span class="section-tag seg">📊 Tópico 1 — Segmentação de Mercado</span>
      <h2>Psicográfica & Comportamental</h2>
      <p class="slide-subtitle">O perfil psicológico e os hábitos que definem nossos clientes ideais.</p>
      <div class="grid-2">
        <div class="glass-card">
          <div class="card-icon yellow">🧠</div>
          <div class="card-title">Perfil Psicográfico</div>
          <div class="card-text">
            <div class="segment-pill">
              <span class="segment-emoji">🎯</span>
              <div class="segment-info">
                <h4>Valorizam previsibilidade</h4>
                <p>Pontualidade e segurança são prioridades absolutas</p>
              </div>
            </div>
            <div class="segment-pill">
              <span class="segment-emoji">😮‍💨</span>
              <div class="segment-info">
                <h4>Alto estresse matinal</h4>
                <p>Buscam qualidade de vida e conforto no deslocamento</p>
              </div>
            </div>
            <div class="segment-pill">
              <span class="segment-emoji">🛡️</span>
              <div class="segment-info">
                <h4>Motoristas: estabilidade</h4>
                <p>Preferem "renda fixa" à caça exaustiva por corridas diárias</p>
              </div>
            </div>
          </div>
        </div>
        <div class="glass-card">
          <div class="card-icon red">📱</div>
          <div class="card-title">Perfil Comportamental</div>
          <div class="card-text">
            <div class="segment-pill" style="border-color: rgba(0, 212, 170, 0.25);">
              <span class="segment-emoji">🔁</span>
              <div class="segment-info">
                <h4>Heavy Users</h4>
                <p>Mesmo trajeto <span class="highlight">5x a 6x por semana</span> — público ideal para assinatura</p>
              </div>
            </div>
            <div class="segment-pill" style="border-color: rgba(255, 107, 107, 0.25);">
              <span class="segment-emoji">😤</span>
              <div class="segment-info">
                <h4>Frustrados</h4>
                <p>Cansados do <span class="highlight-danger">ônibus lotado</span> (Plano Conjunto) e irritados com a <span class="highlight-danger">oscilação de preços</span> do Uber/99</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         SLIDE 4: 5 FORÇAS DE PORTER – VISÃO GERAL
         ============================================ -->
    <section data-background="var(--bg-dark)">
      <span class="section-tag porter">⚔️ Tópico 2 — 5 Forças de Porter</span>
      <h2>Visão Geral das Forças Competitivas</h2>
      <p class="slide-subtitle">Ferramenta de Michael Porter para avaliar a atratividade e barreiras do mercado.</p>
      <div class="porter-diagram">
        <div class="porter-force top">
          <span class="porter-arrow">⬇️</span>
          <span class="porter-force-label">Ameaça de Novos Entrantes</span>
          <span class="threat-badge medio">MÉDIO/ALTO</span>
        </div>
        <div class="porter-force left">
          <span class="porter-arrow">➡️</span>
          <span class="porter-force-label">Poder dos Fornecedores</span>
          <span class="threat-badge alto">ALTO</span>
        </div>
        <div class="porter-center">
          <div style="font-size: 1.8em; margin-bottom: 6px;">⚔️</div>
          <div style="font-family: var(--font-heading); font-weight: 700; font-size: 1em;">Rivalidade<br/>Concorrencial</div>
          <span class="threat-badge alto" style="margin-top: 8px;">ALTO</span>
        </div>
        <div class="porter-force right">
          <span class="porter-arrow">⬅️</span>
          <span class="porter-force-label">Poder dos Clientes</span>
          <span class="threat-badge alto">ALTO</span>
        </div>
        <div class="porter-force bottom">
          <span class="porter-arrow">⬆️</span>
          <span class="porter-force-label">Produtos Substitutos</span>
          <span class="threat-badge muito-alto">MUITO ALTO</span>
        </div>
      </div>
    </section>

    <!-- ============================================
         SLIDE 5: PORTER – CONCORRENTES & NOVOS ENTRANTES
         ============================================ -->
    <section data-background="var(--bg-dark)">
      <span class="section-tag porter">⚔️ Tópico 2 — 5 Forças de Porter</span>
      <h2>Concorrentes & Novos Entrantes</h2>
      <div class="grid-2" style="margin-top: 16px;">
        <div class="glass-card">
          <span class="threat-badge alto">🔴 ALTO</span>
          <div class="card-title" style="font-size: 1.05em;">Poder dos Concorrentes Diretos</div>
          <div class="divider"></div>
          <div class="card-text">
            <p style="margin-bottom: 8px; font-size: 0.88em;">
              <span class="highlight-danger">Uber, 99 e inDrive</span> dominam a mobilidade urbana com enormes bases de usuários.
            </p>
            <p style="margin-bottom: 8px; font-size: 0.88em;">
              Embora não foquem em <span class="highlight">"assinatura"</span>, possuem capital e infraestrutura massivos.
            </p>
            <p style="font-size: 0.88em;">
              BlaBlaCar foca em viagens intermunicipais, mas pode adaptar o modelo.
            </p>
          </div>
        </div>
        <div class="glass-card">
          <span class="threat-badge medio">🟡 MÉDIO/ALTO</span>
          <div class="card-title" style="font-size: 1.05em;">Ameaça de Novos Entrantes</div>
          <div class="divider"></div>
          <div class="card-text">
            <p style="margin-bottom: 8px; font-size: 0.88em;">
              Barreira tecnológica (criar o app): <span class="highlight-warning">Média</span>
            </p>
            <p style="margin-bottom: 8px; font-size: 0.88em;">
              Barreira de adoção (ganhar confiança): <span class="highlight-danger">Alta</span>
            </p>
            <p style="font-size: 0.88em;">
              ⚠️ Maior risco: um gigante como a <span class="highlight-danger">Uber copiar</span> a funcionalidade se se provar lucrativa.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         SLIDE 6: PORTER – SUBSTITUTOS, FORNECEDORES, CLIENTES
         ============================================ -->
    <section data-background="var(--bg-dark)">
      <span class="section-tag porter">⚔️ Tópico 2 — 5 Forças de Porter</span>
      <h2>Substitutos, Fornecedores & Clientes</h2>
      <div class="grid-3" style="margin-top: 16px;">
        <div class="glass-card">
          <span class="threat-badge muito-alto">🔴 MUITO ALTO</span>
          <div class="card-title">Produtos Substitutos</div>
          <div class="divider"></div>
          <div class="card-text" style="font-size: 0.82em;">
            <p style="margin-bottom: 6px;">🚌 Transporte público (ônibus/metrô)</p>
            <p style="margin-bottom: 6px;">🚗 Veículo próprio</p>
            <p style="margin-bottom: 6px;">🏠 Home office</p>
            <p>📱 <span class="highlight-danger">Vans informais e contratos via WhatsApp</span> — maiores concorrentes!</p>
          </div>
        </div>
        <div class="glass-card">
          <span class="threat-badge alto">🔴 ALTO</span>
          <div class="card-title">Poder dos Fornecedores (Motoristas)</div>
          <div class="divider"></div>
          <div class="card-text" style="font-size: 0.82em;">
            <p style="margin-bottom: 6px;">Motoristas são o <span class="highlight-danger">gargalo</span> do negócio.</p>
            <p style="margin-bottom: 6px;">Já possuem opção de rodar com Uber/99 com flexibilidade total.</p>
            <p>É preciso <span class="highlight">provar matematicamente</span> que a "venda da rota" gera mais lucro/hora.</p>
          </div>
        </div>
        <div class="glass-card">
          <span class="threat-badge alto">🔴 ALTO</span>
          <div class="card-title">Poder dos Clientes (Passageiros)</div>
          <div class="divider"></div>
          <div class="card-text" style="font-size: 0.82em;">
            <p style="margin-bottom: 6px;">Custo de troca: <span class="highlight-danger">zero</span>.</p>
            <p style="margin-bottom: 6px;">Se o motorista atrasar, voltam ao Uber/ônibus no dia seguinte.</p>
            <p>Retenção depende exclusivamente da <span class="highlight">confiabilidade do serviço</span>.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         SLIDE 7: ESTRATÉGIA – VISÃO GERAL
         ============================================ -->
    <section data-background="var(--bg-dark)">
      <span class="section-tag strategy">🎯 Tópico 3 — Estratégia de Cobertura</span>
      <h2>Marketing Diferenciado com Início em Nicho</h2>
      <p class="slide-subtitle">A estratégia ideal: começar concentrado, depois expandir com propostas diferenciadas.</p>
      <div style="display: flex; align-items: center; gap: 40px; margin: 24px 0;">
        <div style="flex: 1; text-align: center;">
          <div style="width: 100px; height: 100px; border-radius: 50%; background: rgba(108, 99, 255, 0.15); border: 2px solid var(--primary); display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; font-size: 2.2em;">
            🎯
          </div>
          <div style="font-family: var(--font-heading); font-weight: 700; font-size: 1.05em;">Fase 1</div>
          <div style="color: var(--primary-light); font-weight: 600; font-size: 0.88em;">Nicho / Concentrada</div>
          <div style="color: var(--text-muted); font-size: 0.78em; margin-top: 4px;">Domine uma rota</div>
        </div>
        <div style="flex: 0; display: flex; flex-direction: column; align-items: center; gap: 4px;">
          <svg width="60" height="24" viewBox="0 0 60 24"><path d="M0 12 H50 M42 4 L54 12 L42 20" stroke="url(#arrowGrad)" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><defs><linearGradient id="arrowGrad" x1="0" y1="0" x2="60" y2="0"><stop stop-color="#6c63ff"/><stop offset="1" stop-color="#00d4aa"/></linearGradient></defs></svg>
          <span style="font-size: 0.68em; color: var(--text-muted);">Expandir</span>
        </div>
        <div style="flex: 1; text-align: center;">
          <div style="width: 100px; height: 100px; border-radius: 50%; background: rgba(0, 212, 170, 0.12); border: 2px solid var(--accent); display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; font-size: 2.2em;">
            🌐
          </div>
          <div style="font-family: var(--font-heading); font-weight: 700; font-size: 1.05em;">Fase 2</div>
          <div style="color: var(--accent-light); font-weight: 600; font-size: 0.88em;">Marketing Diferenciado</div>
          <div style="color: var(--text-muted); font-size: 0.78em; margin-top: 4px;">Múltiplos segmentos</div>
        </div>
      </div>
    </section>

    <!-- ============================================
         SLIDE 8: ESTRATÉGIA – FASE 1
         ============================================ -->
    <section data-background="var(--bg-dark)">
      <span class="section-tag strategy">🎯 Tópico 3 — Estratégia de Cobertura</span>
      <h2>Fase 1: Estratégia de Nicho</h2>
      <p class="slide-subtitle">No lançamento, não abraçar a cidade inteira. Concentrar-se e dominar.</p>
      <div class="phase-card phase1" style="max-width: 100%;">
        <span class="phase-number">01</span>
        <div style="display: flex; gap: 32px; align-items: flex-start;">
          <div style="flex: 1;">
            <div class="card-title" style="font-size: 1.1em; margin-bottom: 12px;">
              <span class="highlight-purple">Concentração em uma rota específica</span>
            </div>
            <div class="card-text" style="font-size: 0.9em;">
              <p style="margin-bottom: 12px;">Escolha um trajeto com <span class="highlight-danger">muita dor</span>:</p>
              <div class="segment-pill" style="border-color: rgba(108, 99, 255, 0.3);">
                <span class="segment-emoji">🏘️</span>
                <div class="segment-info">
                  <h4>Exemplo de rota ideal</h4>
                  <p>Bairro residencial populoso ➜ Polo industrial / Campus universitário isolado</p>
                </div>
              </div>
              <div class="segment-pill" style="border-color: rgba(0, 212, 170, 0.3); margin-top: 8px;">
                <span class="segment-emoji">🎯</span>
                <div class="segment-info">
                  <h4>Objetivo</h4>
                  <p>Garantir que o <span class="highlight">Match</span> entre passageiro e motorista aconteça rapidamente</p>
                </div>
              </div>
            </div>
          </div>
          <div style="flex: 0 0 auto; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 16px 24px; background: rgba(108, 99, 255, 0.08); border-radius: var(--radius); border: 1px solid rgba(108, 99, 255, 0.2);">
            <div style="font-size: 2em;">📌</div>
            <div style="font-family: var(--font-heading); font-weight: 700; font-size: 0.85em; text-align: center;">Dominar<br/>antes de<br/>expandir</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         SLIDE 9: ESTRATÉGIA – FASE 2
         ============================================ -->
    <section data-background="var(--bg-dark)">
      <span class="section-tag strategy">🎯 Tópico 3 — Estratégia de Cobertura</span>
      <h2>Fase 2: Marketing Diferenciado</h2>
      <p class="slide-subtitle">Propostas de valor distintas para segmentos distintos.</p>
      <div class="grid-3" style="margin-top: 8px;">
        <div class="glass-card" style="border-top: 3px solid var(--danger);">
          <div style="text-align: center; margin-bottom: 14px;">
            <div style="font-size: 2.2em; margin-bottom: 8px;">🚌</div>
            <div class="card-title" style="font-size: 1em;">Segmento 1</div>
          </div>
          <div class="divider"></div>
          <div style="font-family: var(--font-heading); font-weight: 600; color: var(--danger-light); font-size: 0.88em; margin-bottom: 8px;">
            Passageiros de ônibus lotado
          </div>
          <div class="card-text" style="font-size: 0.82em;">
            <p><span class="highlight">Plano Conjunto</span></p>
            <p style="margin-top: 4px;">Foco: preço acessível + dignidade no deslocamento</p>
          </div>
        </div>
        <div class="glass-card" style="border-top: 3px solid var(--primary);">
          <div style="text-align: center; margin-bottom: 14px;">
            <div style="font-size: 2.2em; margin-bottom: 8px;">🚗</div>
            <div class="card-title" style="font-size: 1em;">Segmento 2</div>
          </div>
          <div class="divider"></div>
          <div style="font-family: var(--font-heading); font-weight: 600; color: var(--primary-light); font-size: 0.88em; margin-bottom: 8px;">
            Profissionais classe média
          </div>
          <div class="card-text" style="font-size: 0.82em;">
            <p><span class="highlight-purple">Plano Individual Carro</span></p>
            <p style="margin-top: 4px;">Foco: fugir da tarifa dinâmica + conforto garantido</p>
          </div>
        </div>
        <div class="glass-card" style="border-top: 3px solid var(--accent);">
          <div style="text-align: center; margin-bottom: 14px;">
            <div style="font-size: 2.2em; margin-bottom: 8px;">🏍️</div>
            <div class="card-title" style="font-size: 1em;">Segmento 3</div>
          </div>
          <div class="divider"></div>
          <div style="font-family: var(--font-heading); font-weight: 600; color: var(--accent-light); font-size: 0.88em; margin-bottom: 8px;">
            Jovens / Solteiros apressados
          </div>
          <div class="card-text" style="font-size: 0.82em;">
            <p><span class="highlight">Plano Moto</span></p>
            <p style="margin-top: 4px;">Foco: agilidade máxima + economia no deslocamento</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         SLIDE 10: DIFERENCIAÇÃO – VANTAGENS COMPETITIVAS
         ============================================ -->
    <section data-background="var(--bg-dark)">
      <span class="section-tag diff">🏆 Tópico 4 — Diferenciação e Posicionamento</span>
      <h2>As 4 Vantagens Competitivas</h2>
      <p class="slide-subtitle">Como o RotaFixa vence os contratos informais do WhatsApp e os gigantes da mobilidade.</p>
      <div class="grid-4" style="margin-top: 8px;">
        <div class="glass-card" style="text-align: center;">
          <div class="adv-number" style="color: var(--accent);">01</div>
          <div class="card-title">Sistema de Backup</div>
          <div class="card-text" style="font-size: 0.82em; text-align: center;">
            A "Bala de Prata" — motorista reserva automático se o principal faltar
          </div>
        </div>
        <div class="glass-card" style="text-align: center;">
          <div class="adv-number" style="color: var(--primary-light);">02</div>
          <div class="card-title">Anticalote</div>
          <div class="card-text" style="font-size: 0.82em; text-align: center;">
            Intermediação financeira profissional — sem cobrar vizinho no fim do mês
          </div>
        </div>
        <div class="glass-card" style="text-align: center;">
          <div class="adv-number" style="color: var(--warning);">03</div>
          <div class="card-title">Match Compartilhado</div>
          <div class="card-text" style="font-size: 0.82em; text-align: center;">
            3x a 4x o valor por viagem sem rodar vazio — imbatível contra Uber
          </div>
        </div>
        <div class="glass-card" style="text-align: center;">
          <div class="adv-number" style="color: var(--danger);">04</div>
          <div class="card-title">Congelamento de Preços</div>
          <div class="card-text" style="font-size: 0.82em; text-align: center;">
            Fim da ansiedade — preço fixo mesmo em dias de chuva ou horário de pico
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         SLIDE 11: DIFERENCIAÇÃO – DETALHAMENTO
         ============================================ -->
    <section data-background="var(--bg-dark)">
      <span class="section-tag diff">🏆 Tópico 4 — Diferenciação e Posicionamento</span>
      <h2>Detalhamento dos Diferenciais</h2>
      <div class="grid-2" style="margin-top: 16px;">
        <div class="glass-card" style="border-left: 3px solid var(--accent);">
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
            <div class="card-icon green" style="margin-bottom: 0; width: 40px; height: 40px; font-size: 1.1em;">🛡️</div>
            <div class="card-title" style="margin-bottom: 0;">Sistema de Backup</div>
          </div>
          <div class="card-text" style="font-size: 0.85em;">
            No mercado informal via WhatsApp, <span class="highlight-danger">se o motorista fura, o passageiro perde a hora</span>.
            O RotaFixa garante um motorista reserva <span class="highlight">automaticamente</span> — maior diferencial de confiabilidade.
          </div>
        </div>
        <div class="glass-card" style="border-left: 3px solid var(--primary);">
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
            <div class="card-icon purple" style="margin-bottom: 0; width: 40px; height: 40px; font-size: 1.1em;">💳</div>
            <div class="card-title" style="margin-bottom: 0;">Segurança Financeira</div>
          </div>
          <div class="card-text" style="font-size: 0.85em;">
            O motorista <span class="highlight-danger">não precisa cobrar o vizinho</span> no fim do mês.
            A intermediação financeira <span class="highlight-purple">profissionaliza</span> a relação passageiro–motorista.
          </div>
        </div>
        <div class="glass-card" style="border-left: 3px solid var(--warning);">
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
            <div class="card-icon yellow" style="margin-bottom: 0; width: 40px; height: 40px; font-size: 1.1em;">📈</div>
            <div class="card-title" style="margin-bottom: 0;">Rentabilidade Otimizada</div>
          </div>
          <div class="card-text" style="font-size: 0.85em;">
            Ganhar <span class="highlight">3x a 4x</span> o valor de uma viagem fazendo exatamente o mesmo trajeto
            — <span class="highlight-warning">sem rodar vazio</span>. Imbatível contra apps tradicionais.
          </div>
        </div>
        <div class="glass-card" style="border-left: 3px solid var(--danger);">
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
            <div class="card-icon red" style="margin-bottom: 0; width: 40px; height: 40px; font-size: 1.1em;">❄️</div>
            <div class="card-title" style="margin-bottom: 0;">Congelamento de Preços</div>
          </div>
          <div class="card-text" style="font-size: 0.85em;">
            Fim da ansiedade de abrir o app e ver a corrida custando <span class="highlight-danger">o triplo</span>.
            Preço fixo mensal — <span class="highlight">chuva ou sol</span>, pico ou não.
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         SLIDE 12: POSICIONAMENTO DE MARCA
         ============================================ -->
    <section data-background="var(--bg-dark)">
      <span class="section-tag diff">🏆 Tópico 4 — Diferenciação e Posicionamento</span>
      <h2>Posicionamento de Marca</h2>
      <p class="slide-subtitle">
        O RotaFixa não é um "aplicativo de táxi". É uma
        <span class="highlight">"assinatura de tranquilidade diária"</span>.
      </p>
      <div style="display: flex; flex-direction: column; gap: 16px; margin-top: 12px;">
        <div class="quote-block">
          <div class="quote-label">🚌 Para quem anda de ônibus</div>
          <div class="quote-text">"O upgrade para a dignidade que cabe no seu bolso."</div>
        </div>
        <div class="quote-block purple">
          <div class="quote-label">📱 Para quem usa Uber</div>
          <div class="quote-text">"O fim da roleta-russa de preços matinais."</div>
        </div>
        <div class="quote-block yellow">
          <div class="quote-label">🚗 Para o Motorista</div>
          <div class="quote-text">"Renda garantida no início do mês, sem caçar passageiro."</div>
        </div>
      </div>
    </section>

    <!-- ============================================
         SLIDE 13: ENCERRAMENTO
         ============================================ -->
    <section data-background="linear-gradient(135deg, #0a0a1a 0%, #1a1040 40%, #0d2b3e 100%)">
      <div style="text-align: center;">
        <div style="margin-bottom: 20px;">
          <svg width="60" height="60" viewBox="0 0 72 72" fill="none" style="filter: drop-shadow(0 0 20px rgba(108,99,255,0.5));">
            <circle cx="36" cy="36" r="34" stroke="url(#grad2)" stroke-width="3" fill="rgba(108,99,255,0.08)"/>
            <path d="M24 44 L36 22 L48 44" stroke="#00d4aa" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M28 38 H44" stroke="#6c63ff" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="36" cy="48" r="3" fill="#00d4aa"/>
            <defs><linearGradient id="grad2" x1="0" y1="0" x2="72" y2="72"><stop stop-color="#6c63ff"/><stop offset="1" stop-color="#00d4aa"/></linearGradient></defs>
          </svg>
        </div>
        <h1 style="font-size: 2.4em !important; margin-bottom: 12px;">
          <span class="gradient-text">RotaFixa</span>
        </h1>
        <p style="font-size: 1.1em; color: var(--text-secondary); text-align: center; margin: 0 auto 28px; max-width: 600px;">
          A assinatura de tranquilidade diária que transforma o deslocamento urbano.
        </p>
        <div style="display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; margin-bottom: 28px;">
          <div style="text-align: center; padding: 14px 20px; background: rgba(0, 212, 170, 0.08); border: 1px solid rgba(0, 212, 170, 0.2); border-radius: var(--radius-sm);">
            <div style="font-size: 1.6em; margin-bottom: 4px;">🛡️</div>
            <div style="font-size: 0.75em; color: var(--accent-light); font-weight: 600;">Backup</div>
          </div>
          <div style="text-align: center; padding: 14px 20px; background: rgba(108, 99, 255, 0.08); border: 1px solid rgba(108, 99, 255, 0.2); border-radius: var(--radius-sm);">
            <div style="font-size: 1.6em; margin-bottom: 4px;">💳</div>
            <div style="font-size: 0.75em; color: var(--primary-light); font-weight: 600;">Anticalote</div>
          </div>
          <div style="text-align: center; padding: 14px 20px; background: rgba(255, 217, 61, 0.08); border: 1px solid rgba(255, 217, 61, 0.2); border-radius: var(--radius-sm);">
            <div style="font-size: 1.6em; margin-bottom: 4px;">📈</div>
            <div style="font-size: 0.75em; color: var(--warning-light); font-weight: 600;">Match</div>
          </div>
          <div style="text-align: center; padding: 14px 20px; background: rgba(255, 107, 107, 0.08); border: 1px solid rgba(255, 107, 107, 0.2); border-radius: var(--radius-sm);">
            <div style="font-size: 1.6em; margin-bottom: 4px;">❄️</div>
            <div style="font-size: 0.75em; color: var(--danger-light); font-weight: 600;">Preço Fixo</div>
          </div>
        </div>
        <div class="cta-box" style="margin: 0 auto;">
          🚀 Obrigado!
        </div>
      </div>
    </section>

  </div>
</div>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
    overflow: hidden;
  }
  :global(#app) {
    width: 100%;
    height: 100vh;
  }
  .reveal {
    width: 100%;
    height: 100vh;
  }

  /* Hero Landing Slide */
  .hero-landing {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .route-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
  }

  .hero-title {
    position: relative;
    z-index: 1;
    font-family: 'Space Grotesk', var(--font-heading) !important;
    font-size: 5.5em !important;
    font-weight: 700 !important;
    letter-spacing: -0.03em !important;
    color: var(--text-primary) !important;
    text-align: center;
  }

  .hero-title-accent {
    background: linear-gradient(135deg, #6c63ff, #00d4aa);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
</style>
