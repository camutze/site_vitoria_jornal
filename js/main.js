/* =====================================================
   ILHA SEM ESTADO? — interações (JavaScript puro)
   Edite os blocos de CONFIGURAÇÃO abaixo para trocar
   conteúdos sem mexer no resto do código.
   ===================================================== */


/* ====================== CONFIGURAÇÃO ====================== */

// Entrevistas em vídeo (seção "Conheça a história dos moradores")
// yt = ID do vídeo no YouTube (o trecho depois de youtu.be/)
const MORADORES = [
  {
    yt: 'wUAblKFNSvw',
    titulo: 'Entrevista com Jessica Ritta, mãe e avó',
    texto: 'Jéssica Ritta, sua mãe e sua avó compartilham histórias, memórias e experiências de vida na Ilha das Peças. Da infância às experiências da vida adulta, passando pela formação de suas famílias e pela criação dos filhos, as três mulheres ajudam a compreender o papel dos vínculos familiares, da convivência comunitária e dos conhecimentos transmitidos entre gerações, que contribuem para manter viva a memória e a identidade caiçara.'
  },
  {
    yt: 'AKAWWUSCmUQ',
    titulo: 'Entrevista com professor e historiador Zé Muniz',
    texto: 'O professor de História e pesquisador José Carlos Muniz, conhecido como Zé Muniz, compartilha reflexões sobre a história, a identidade e a cultura caiçara do litoral do Paraná. A formação histórica do município, a contribuição dos povos indígenas, africanos, portugueses e de diferentes grupos de imigrantes para a construção das comunidades locais. E o fandango caiçara, a rabeca, a música e a religiosidade, refletindo sobre as transformações culturais ao longo do tempo.'
  },
  {
    yt: 'cKqHtDS-LjY',
    titulo: 'Entrevista com Renato Caiçara',
    texto: 'Renato Caiçara, morador da comunidade e coordenador do Fórum de Povos e Comunidades Tradicionais de Guaraqueçaba, fala sobre suas raízes indígenas, os saberes caiçaras e sua trajetória de vida, marcada pela relação com o território e pela luta para manter viva a cultura de seu povo. Aborda a especulação imobiliária, regularização fundiária e a educação na Vila.'
  },
  {
    yt: 'hFB299iFz4w',
    titulo: 'Entrevista com Carmen Maria do Rosário',
    texto: 'Carmen compartilha sua trajetória de vida na comunidade onde mora há 37 anos. Relembra o surgimento e a evolução do empreendimento comunitário e da cooperativa local. O projeto teve início com a união de 42 mulheres, esposas de pescadores. Atualmente trabalham com gastronomia, com a produção artesanal de pães, e almoço para venda.'
  },
  {
    yt: 'zTQjd9CEktc',
    titulo: 'Entrevista com Mariana Balduzzi',
    texto: 'Mariana, médica e moradora da Vila das Peças, compartilha sobre a realidade da saúde em comunidades isoladas. Trabalhava no atendimento de 15 comunidades caiçaras. Conta como é cuidar da saúde nesses lugares, compreendendo o estilo de vida e as dificuldades do território. Destaca o aprendizado diário, a troca com os moradores e sua visão para o futuro da comunidade.'
  },
  {
    yt: 'RhN_nXXDHvw',
    titulo: 'Entrevista com Celso Roberto Xavier',
    texto: 'Celso Roberto Xavier, nativo da Ilha das Peças, no litoral do Paraná, conta sua trajetória de vida, entre as lembranças da infância na ilha, os anos dedicados ao comércio e o retorno às suas origens para abrir um restaurante local. Conversamos sobre os desafios de empreender diante do isolamento geográfico, desde os limites da rede de captação de água até as adaptações necessárias para garantir a qualidade no comércio.'
  }
];

// Podcast no Spotify — spotify = ID do episódio (o trecho depois de /episode/)
const PODCASTS = [
  {
    spotify: '5hqjtqMHMFPokijffcoosE',
    url: 'https://open.spotify.com/episode/5hqjtqMHMFPokijffcoosE?si=m0iFgGYIRbev7DXct6RKfg',
    titulo: 'A história antes do descobrimento',
    texto: 'No episódio de abertura apresento a história de sugirmento da região, entre as 57 ilhas que compõem o litoral paranaese, até chegar à Ilha das Peças.'
  },
  {
    spotify: '3NkjeZ7gUK1BFl9ZszSSZX',
    url: 'https://open.spotify.com/episode/3NkjeZ7gUK1BFl9ZszSSZX?si=afIcrXquScqqJZbvhiJqfg',
    titulo: "Dentro d'água, sobre a terra",
    texto: 'Entre manguezais, rios e águas estuarinas, a Vila das Peças abriga uma biodiversidade que faz da região uma área de grande importância ecológica. Mas a presença de tantas espécies também convive com pressões provocadas pelas atividades humanas.'
  },
  {
    spotify: '5Wv0wGQ6ldHx7bWZLdSGPN',
    url: 'https://open.spotify.com/episode/5Wv0wGQ6ldHx7bWZLdSGPN?si=ff312d50576f400f',
    titulo: 'Quanto vale seu terreno',
    texto: 'Converso com Eduardo Vedor de Paulo, geógrafo e professor da Universidade Federal do Paraná. A conversa passa pela criação do Parque Nacional do Superagui, pelas regras das unidades de conservação e pelos desafios da regularização fundiária.'
  },
  {
    spotify: '38OxvOvzkfJmrCMCE2qAVZ',
    url: 'https://open.spotify.com/episode/38OxvOvzkfJmrCMCE2qAVZ?si=9PU_1YzWS9quL9fBRrKNoQ',
    titulo: 'A maré de direitos',
    texto: 'Jaqueline Pereira de Andrade aborda os conflitos entre conservação ambiental e direitos das comunidades tradicionais. A partir de sua atuação como assessora jurídica na organização Terra de Direitos, falamos de leis ambientais e como unidades de conservação afetam o cotidiano de quem vive nelas.'
  },
  {
    spotify: '1ZJ6ITgJRIwWd9OADOFfI5',
    url: 'https://open.spotify.com/episode/1ZJ6ITgJRIwWd9OADOFfI5?si=_FBa6wF8TVyj7SAuJ5lHyA',
    titulo: 'Dentro do mapa',
    texto: 'Uma comunidade pode existir há gerações e, ainda assim, não aparecer nos registros oficiais como deveria. Neste episódio, a geógrafa Laura Krammer fala sobre o trabalho de cartografia realizado pelo projeto Território Caiçara, que registrou as casas, espaços e as formas de ocupação da comunidade.'
  }
];

// Carrossel "Conheça a comunidade e a sua cultura" (./src/carrossel/)
const CAROUSEL_SLIDES = [
  { src: './src/carrossel/foto_1.webp',  legenda: 'Cemitério da Ilha das Peças. Foto: Daniel Chapaval' },
  { src: './src/carrossel/foto_2.webp',  legenda: 'Letreiro turístico na Cooperativa, em frente ao trapiche.' },
  { src: './src/carrossel/foto_3.webp',  legenda: 'Foto: Vitória Smarci', alt: 'Quiosque Maré Alta, de madeira pintada de azul, com uma rede de pesca e uma cadeira de plástico na areia em frente' },
  { src: './src/carrossel/foto_4.webp',  legenda: 'Pescadores observam o mar. Foto: Daniel Chapaval' },
  { src: './src/carrossel/foto_5.webp',  legenda: 'Renato Caiçara mostrando a torre do Mato da Ilha que fazia parte de um antigo sistema de controle e vigilância da navegação na baía de Paranaguá. Foto: Daniel Chapaval' },
  { src: './src/carrossel/foto_6.webp',  legenda: 'Foto: Vitória Smarci', alt: 'Placa de madeira com setas indicando destinos como Ilha das Peças, Superagui e Paranaguá, em meio à vegetação' },
  { src: './src/carrossel/foto_7.webp',  legenda: 'Campo de futebol da Vila. Foto: Vitória Smarci' },
  { src: './src/carrossel/foto_8.webp',  legenda: 'Jessica Ritta e sua família. Foto: Vitória Smarci' },
  { src: './src/carrossel/foto_9.webp',  legenda: 'Pescador pintando o novo barco. Foto: Vitória Smarci' },
  { src: './src/carrossel/foto_10.webp', legenda: 'Comércio local. Foto: Vitória Smarci' },
  { src: './src/carrossel/foto_11.webp', legenda: 'Integrantes da cooperativa de mulheres. Foto: Vitória Smarci' },
  { src: './src/carrossel/foto_12.webp', legenda: 'Aparição da baleia que visita a Ilha. Foto: Daniel Chapaval' }
];

// Galeria de fotos (./src/galeria/) — SOMENTE AS FOTOS, SEM LEGENDAS
const GALERIA_FOTOS = [
  'foto_2.webp', 'foto_3.webp', 'foto_4.webp', 'foto_6.webp', 'foto_8.webp', 'foto_8(1).webp', 'foto_9.webp',
  'foto_10.webp', 'foto_11.webp', 'foto_12.webp', 'foto_13.webp', 'foto_14.webp', 'foto_16.webp', 'foto_17.webp',
  'foto_18.webp', 'foto_19.webp', 'foto_22.webp', 'foto_23.webp', 'foto_24.webp', 'foto_25.webp', 'foto_26.webp',
  'foto_27.webp', 'foto_28.webp', 'foto_30.webp', 'foto_31.webp', 'foto_32.webp', 'foto_33.webp', 'foto_34.webp',
  'foto_37.webp', 'foto_40.webp', 'foto_42.webp', 'foto_43.webp', 'foto_44.webp', 'foto_45.webp', 'foto_46.webp',
  'foto_47.webp', 'foto_48.webp', 'foto_51.webp', 'foto_53.webp', 'foto_54.webp', 'foto_55.webp', 'foto_56.webp',
  'foto_57.webp', 'foto_58.webp', 'foto_59.webp', 'foto_60.webp', 'foto_61.webp', 'foto_62.webp', 'foto_63.webp',
  'foto_64.webp', 'foto_65.webp', 'foto_66.webp', 'foto_67.webp', 'foto_68.webp', 'foto_69.webp', 'foto_70.webp',
  'foto_71.webp', 'foto_72.webp', 'foto_73.webp', 'foto_74.webp', 'foto_75.webp', 'foto_76.webp', 'foto_77.webp',
  'foto_78.webp', 'foto_79.webp'
].map(nome => './src/galeria/' + nome);

// Quantas fotos aparecem na prévia da galeria na página inicial
const GALERIA_PREVIA_QTD = 9;

// Linha do tempo histórica da região das ilhas (dados corretos enviados no PDF)
const TIMELINE = [
  { ano: '7 a 3 mil anos atrás', texto: 'Presença de sambaquis' },
  { ano: '1800', texto: 'Utilização da ilha como fazenda escravagista' },
  { ano: '1880', texto: 'Construção da 1ª igreja' },
  { ano: '1900', texto: 'Realização do 1º Festejo de São Sebastião' },
  { ano: '1900 a 1930', texto: 'Migração interna da região de Guarituba para a região de Ponta das Peças' },
  { ano: '1930', texto: 'Chegada do primeiro barco a motor' },
  { ano: '1936', texto: 'Construção do campo de futebol' },
  { ano: '1946', texto: 'Abertura do Canal de Varadouro' },
  { ano: '1970', texto: 'Soltura de cerca de 500 búfalos no território' },
  { ano: '1980', texto: 'Início da construção de casas de veraneio' },
  { ano: '1982', texto: 'Oficialização da Escola Municipal Alice da Silva Sobrinho' },
  { ano: '1985', texto: 'Instalação de aparelhos telefônicos' },
  { ano: '1989', texto: 'Criação do Parque Nacional de Superagui' },
  { ano: '1994', texto: 'Criação da Associação de Moradores da Vila das Peças; Chegada da energia elétrica na comunidade' },
  { ano: '1997', texto: 'Criação do Clube de Mulheres, atual Cooperativa das Mulheres da Vila das Peças' },
  { ano: '1998', texto: 'Criação do Registro Imobiliário Patrimonial (RIP)' },
  { ano: '2000', texto: 'Construção das casas grandes de veraneio' },
  { ano: '2003', texto: 'Início das atividades do Colégio Estadual do Campo Ilha das Peças' },
  { ano: '2007', texto: 'Abertura de Polo da Uninter, com cursos de graduação em EAD e chegada de internet na Vila das Peças' },
  { ano: '2023', texto: 'Criação da Comissão da Comunidade de Vila das Peças' }
];


/* ====================== FUNÇÕES AUXILIARES ====================== */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// IDs de exemplo (ex.: VIDEO_ID_01) mostram um aviso em vez de um player quebrado
const isPlaceholderId = (id) => !id || /^(VIDEO|EPISODE|PODCAST)_ID/i.test(id);

function youtubeEmbed(id, titulo = 'Vídeo') {
  if (isPlaceholderId(id)) {
    return `<div class="video-box media-placeholder"><span>Troque <code>${esc(id || 'VIDEO_ID')}</code> pelo ID do vídeo no js/main.js</span></div>`;
  }
  return `<div class="video-box"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${esc(titulo)}"
    loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
}

function spotifyEmbed(id, titulo = 'Episódio') {
  if (isPlaceholderId(id)) {
    return `<div class="media-placeholder h-[152px] rounded-2xl"><span>Troque <code>${esc(id || 'EPISODE_ID')}</code> pelo ID do episódio no js/main.js</span></div>`;
  }
  return `<iframe class="block w-full rounded-2xl" style="border:0" height="152" loading="lazy" title="${esc(titulo)}"
    src="https://open.spotify.com/embed/episode/${id}?utm_source=generator"
    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`;
}


/* ====================== MENU / CABEÇALHO ====================== */

const header = $('#header');
const menuBtn = $('#menuBtn');
const mobileMenu = $('#mobileMenu');
const headerAlwaysSolid = header && header.classList.contains('is-solid');

if (header && !headerAlwaysSolid) {
  const onScrollHeader = () => header.classList.toggle('is-solid', window.scrollY > 60 || !mobileMenu.classList.contains('hidden'));
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();
}

if (menuBtn && mobileMenu) {
  const setMenu = (open) => {
    mobileMenu.classList.toggle('hidden', !open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    if (!headerAlwaysSolid) header.classList.toggle('is-solid', open || window.scrollY > 60);
  };
  menuBtn.addEventListener('click', () => setMenu(mobileMenu.classList.contains('hidden')));
  $$('a', mobileMenu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) setMenu(false); });
}

// Destaca no menu a seção visível (apenas na página inicial)
const spyLinks = $$('.nav-link[href^="#"]');
if (spyLinks.length && 'IntersectionObserver' in window) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      spyLinks.forEach(a => a.classList.toggle('is-current', a.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  spyLinks.forEach(a => { const s = $(a.getAttribute('href')); if (s) spy.observe(s); });
}


/* ====================== LINHA DO TEMPO ====================== */

const track = $('#timelineTrack');
const panel = $('#timelinePanel');

if (track && panel) {
  let current = 0;

  const showTimeline = (i, scroll = true) => {
    current = Math.max(0, Math.min(TIMELINE.length - 1, i));
    $$('.tl-item', track).forEach((el, idx) => {
      const on = idx === current;
      el.classList.toggle('active', on);
      el.setAttribute('aria-selected', String(on));
      el.tabIndex = on ? 0 : -1;
    });
    const t = TIMELINE[current];
    panel.classList.remove('is-in');
    void panel.offsetWidth; // reinicia a animação do painel
    panel.innerHTML = `<p class="text-sm font-bold uppercase tracking-widest text-amber-dark">${esc(t.ano)}</p>
      <p class="mt-2 text-lg font-semibold leading-snug text-forest">${esc(t.texto)}</p>
      <p class="mt-3 text-xs text-ink/50"><span aria-hidden="true">${current + 1} / ${TIMELINE.length}</span><span class="sr-only">Ponto ${current + 1} de ${TIMELINE.length}</span></p>`;
    panel.classList.add('is-in');
    if (scroll) {
      const el = track.children[current];
      track.scrollTo({ left: el.offsetLeft - track.clientWidth / 2 + el.offsetWidth / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };

  TIMELINE.forEach((t, i) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'tl-item';
    el.setAttribute('role', 'tab');
    el.setAttribute('aria-controls', 'timelinePanel');
    el.setAttribute('aria-label', `${t.ano}: ${t.texto}`);
    el.innerHTML = `<span class="tl-dot" aria-hidden="true"></span><span class="tl-year">${esc(t.ano)}</span><span class="tl-title">${esc(t.texto)}</span>`;
    el.addEventListener('click', () => showTimeline(i));
    el.addEventListener('mouseenter', () => { if (window.matchMedia('(hover: hover)').matches) showTimeline(i, false); });
    el.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); showTimeline(current + 1); track.children[current].focus(); }
      if (e.key === 'ArrowLeft')  { e.preventDefault(); showTimeline(current - 1); track.children[current].focus(); }
      if (e.key === 'Home')       { e.preventDefault(); showTimeline(0); track.children[current].focus(); }
      if (e.key === 'End')        { e.preventDefault(); showTimeline(TIMELINE.length - 1); track.children[current].focus(); }
    });
    track.appendChild(el);
  });
  showTimeline(0, false);

  $('#tlPrev')?.addEventListener('click', () => showTimeline(current - 1));
  $('#tlNext')?.addEventListener('click', () => showTimeline(current + 1));
}


/* ====================== CARROSSEL ====================== */

const carousel = $('#carousel');
if (carousel) {
  const dots = $('#carDots');
  CAROUSEL_SLIDES.forEach((slide, idx) => {
    // Texto alternativo: descrição da foto, sem o crédito do fotógrafo
    const alt = slide.alt || slide.legenda.replace(/\s*Foto:.*$/, '').replace(/\.$/, '');
    carousel.insertAdjacentHTML('beforeend', `
      <figure class="car-slide" aria-roledescription="slide" aria-label="${idx + 1} de ${CAROUSEL_SLIDES.length}">
        <button type="button" class="lb-trigger block w-full overflow-hidden" data-src="${slide.src}" data-cap="${esc(slide.legenda)}" data-group="carrossel" aria-label="Ampliar foto ${idx + 1} de ${CAROUSEL_SLIDES.length}: ${esc(alt)}">
          <img src="${slide.src}" alt="${esc(alt)}" class="aspect-[4/3] w-full object-cover" loading="${idx < 3 ? 'eager' : 'lazy'}" />
        </button>
        <figcaption class="p-4 text-xs leading-relaxed text-ink/85 sm:text-sm">${esc(slide.legenda)}</figcaption>
      </figure>`);
    if (dots) {
      const d = document.createElement('button');
      d.type = 'button';
      d.className = 'car-dot';
      d.setAttribute('aria-label', `Ir para a foto ${idx + 1}`);
      d.addEventListener('click', () => goTo(idx));
      dots.appendChild(d);
    }
  });

  const slides = () => Array.from(carousel.children);
  const step = () => (slides()[0]?.getBoundingClientRect().width || 300) + 20;
  const behavior = reduceMotion ? 'auto' : 'smooth';
  const goTo = (i) => carousel.scrollTo({ left: slides()[i].offsetLeft - carousel.offsetLeft, behavior });
  const atEnd = () => carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 8;
  const next = () => atEnd() ? carousel.scrollTo({ left: 0, behavior }) : carousel.scrollBy({ left: step(), behavior });
  const prev = () => carousel.scrollLeft <= 8 ? carousel.scrollTo({ left: carousel.scrollWidth, behavior }) : carousel.scrollBy({ left: -step(), behavior });

  $('#carNext')?.addEventListener('click', next);
  $('#carPrev')?.addEventListener('click', prev);

  // Indicador (bolinhas) acompanha a rolagem
  const updateDots = () => {
    if (!dots) return;
    const i = Math.round(carousel.scrollLeft / step());
    Array.from(dots.children).forEach((d, idx) => {
      const on = idx === Math.min(i, CAROUSEL_SLIDES.length - 1);
      d.classList.toggle('active', on);
      if (on) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
  };

  // Teclado: ← → passam de uma foto para outra (o foco acompanha)
  carousel.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const btns = $$('.lb-trigger', carousel);
    const i = btns.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + btns.length) % btns.length;
    btns[n].focus({ preventScroll: true });
    goTo(n);
  });
  carousel.addEventListener('scroll', () => requestAnimationFrame(updateDots), { passive: true });
  updateDots();

  // Autoplay: pausa no hover/toque/foco e volta ao início no fim
  let timer = null;
  const play = () => { if (!reduceMotion && !timer) timer = setInterval(next, 4500); };
  const pause = () => { clearInterval(timer); timer = null; };
  const wrap = carousel.parentElement;
  wrap.addEventListener('mouseenter', pause);
  wrap.addEventListener('mouseleave', play);
  wrap.addEventListener('focusin', pause);
  wrap.addEventListener('focusout', play);
  carousel.addEventListener('touchstart', pause, { passive: true });
  carousel.addEventListener('touchend', () => setTimeout(play, 3000), { passive: true });
  // Só roda quando o carrossel está visível na tela
  new IntersectionObserver(([e]) => e.isIntersecting ? play() : pause(), { threshold: 0.3 }).observe(carousel);
}


/* ====================== MORADORES + PODCAST ====================== */

const moradoresList = $('#moradoresList');
if (moradoresList) {
  MORADORES.forEach((m) => {
    moradoresList.insertAdjacentHTML('beforeend', `
      <article class="reveal-left grid items-center gap-6 md:grid-cols-2 md:gap-10">
        <div>
          ${youtubeEmbed(m.yt, m.titulo)}
        </div>
        <div class="space-y-3">
          <h3 class="text-sm font-bold uppercase tracking-wide text-forest">${esc(m.titulo)}</h3>
          <p class="text-left leading-relaxed text-ink/85 sm:text-justify hyphens-auto">${esc(m.texto)}</p>
          <a href="https://youtu.be/${m.yt}" target="_blank" rel="noopener noreferrer" class="inline-block text-xs font-semibold text-amber-dark hover:underline">Assistir no YouTube <span aria-hidden="true">↗</span><span class="sr-only"> (abre em nova aba)</span></a>
        </div>
      </article>`);
  });
}

const podcastList = $('#podcastList');
if (podcastList) {
  PODCASTS.forEach((p, i) => {
    podcastList.insertAdjacentHTML('beforeend', `
      <article class="reveal rounded-2xl bg-white/5 p-5 ring-1 ring-white/15 sm:p-6">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-bold uppercase tracking-widest text-amber">Episódio ${i + 1}</span>
          <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="text-xs text-white/80 hover:text-amber hover:underline">Abrir no Spotify <span aria-hidden="true">↗</span><span class="sr-only"> (abre em nova aba)</span></a>
        </div>
        <h3 class="sr-only">Episódio ${i + 1}: ${esc(p.titulo)}</h3>
        ${spotifyEmbed(p.spotify, p.titulo)}
        <p class="mt-4 text-center text-sm leading-relaxed text-white/90">${esc(p.texto)}</p>
      </article>`);
  });
}


/* ====================== GALERIA (SOMENTE FOTOS) ====================== */

const galCard = (src, idx) => `
  <div class="gal-card reveal">
    <button type="button" class="lb-trigger block w-full" data-src="${src}" data-group="galeria" aria-label="Ampliar foto ${idx + 1} de ${GALERIA_FOTOS.length} da galeria">
      <img src="${src}" alt="Fotografia ${idx + 1} de ${GALERIA_FOTOS.length} da Vila das Peças" loading="lazy" />
    </button>
  </div>`;

const galeriaPreview = $('#galeriaPreview');
if (galeriaPreview) GALERIA_FOTOS.slice(0, GALERIA_PREVIA_QTD).forEach((src, i) => galeriaPreview.insertAdjacentHTML('beforeend', galCard(src, i)));

const galeriaGrid = $('#galeriaGrid');
if (galeriaGrid) GALERIA_FOTOS.forEach((src, i) => galeriaGrid.insertAdjacentHTML('beforeend', galCard(src, i)));

// Teclado: ← → movem o foco entre as fotos da galeria
[galeriaPreview, galeriaGrid].forEach(grid => grid?.addEventListener('keydown', e => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  const btns = $$('.lb-trigger', grid);
  const i = btns.indexOf(document.activeElement);
  if (i < 0) return;
  e.preventDefault();
  btns[(i + (e.key === 'ArrowRight' ? 1 : -1) + btns.length) % btns.length].focus();
}));


/* ====================== LIGHTBOX ====================== */
// Qualquer botão com class="lb-trigger" e data-src abre a foto ampliada.
// Botões com o mesmo data-group navegam entre si (setas ‹ › e teclado).

const lb = $('#lightbox');
const lbImg = $('#lbImg');
const lbCap = $('#lbCap');
const lbPrev = $('#lbPrev');
const lbNext = $('#lbNext');
let lbItems = [];
let lbIndex = 0;
let lbReturnFocus = null;

const renderLb = () => {
  const btn = lbItems[lbIndex];
  const cap = btn.dataset.cap || '';
  lbImg.src = btn.dataset.src;
  lbImg.alt = btn.querySelector('img')?.alt || '';
  lbCap.textContent = cap;
  lbCap.classList.toggle('hidden', !cap);
  const multi = lbItems.length > 1;
  lbPrev.classList.toggle('hidden', !multi);
  lbNext.classList.toggle('hidden', !multi);
};

const openLb = (btn) => {
  if (!lb) return;
  const group = btn.dataset.group;
  lbItems = group ? $$(`.lb-trigger[data-group="${group}"]`) : [btn];
  lbIndex = Math.max(0, lbItems.indexOf(btn));
  lbReturnFocus = btn;
  renderLb();
  lb.classList.remove('hidden');
  lb.classList.add('flex');
  document.body.style.overflow = 'hidden';
  $('#lbClose').focus();
};

const closeLb = () => {
  if (!lb) return;
  lb.classList.add('hidden');
  lb.classList.remove('flex');
  document.body.style.overflow = '';
  lbImg.src = '';
  lbReturnFocus?.focus();
};

const stepLb = (dir) => {
  if (lbItems.length < 2) return;
  lbIndex = (lbIndex + dir + lbItems.length) % lbItems.length;
  renderLb();
};

document.addEventListener('click', e => {
  const btn = e.target.closest('.lb-trigger[data-src]');
  if (btn) openLb(btn);
});
$('#lbClose')?.addEventListener('click', closeLb);
lbPrev?.addEventListener('click', () => stepLb(-1));
lbNext?.addEventListener('click', () => stepLb(1));
lb?.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'FIGURE') closeLb(); });
document.addEventListener('keydown', e => {
  if (!lb || lb.classList.contains('hidden')) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') stepLb(-1);
  if (e.key === 'ArrowRight') stepLb(1);
  if (e.key === 'Tab') { // mantém o foco dentro do lightbox
    const f = [$('#lbClose'), lbPrev, lbNext].filter(b => !b.classList.contains('hidden'));
    const i = f.indexOf(document.activeElement);
    e.preventDefault();
    f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  }
});

// Deslizar com o dedo no lightbox (celular)
if (lb) {
  let x0 = null;
  lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) stepLb(dx < 0 ? 1 : -1);
    x0 = null;
  }, { passive: true });
}


/* ====================== NÚMEROS QUE CONTAM ====================== */

$$('[data-count]').forEach(el => {
  const target = Number(el.dataset.count);
  if (reduceMotion) return;
  el.setAttribute('aria-hidden', 'true');
  el.insertAdjacentHTML('afterend', `<span class="sr-only">${target}</span>`);
  el.textContent = '0';
  const io = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    io.disconnect();
    const t0 = performance.now(), dur = 1400;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: 0.6 });
  io.observe(el);
});


/* ====================== ANIMAÇÕES DE ENTRADA ====================== */

if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal, .reveal-left').forEach(el => io.observe(el));
} else {
  $$('.reveal, .reveal-left').forEach(el => el.classList.add('is-visible'));
}


/* ====================== VÍDEO DE CAPA ====================== */
// Sem som e sem autoplay no HTML: só começa sozinho se o sistema não pedir
// "reduzir movimento".

const heroVideo = $('#heroVideo');
if (heroVideo && !reduceMotion) heroVideo.play().catch(() => {});


/* ====================== BARRA DE ACESSIBILIDADE ====================== */
// Botão flutuante discreto (canto inferior esquerdo) com:
// tamanho do texto (A− / A / A+) e alto contraste.
// As preferências ficam salvas no navegador de quem lê.

(() => {
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* sem armazenamento */ } }
  };

  const FONT_STEPS = [87.5, 100, 112.5, 125, 137.5, 150]; // % do tamanho base (1rem)
  let fontIdx = FONT_STEPS.indexOf(Number(store.get('a11y-font')));
  if (fontIdx < 0) fontIdx = 1;
  let highContrast = store.get('a11y-contrast') === '1';

  const bar = document.createElement('div');
  bar.className = 'a11y';
  bar.innerHTML = `
    <button type="button" class="a11y-toggle" aria-expanded="false" aria-controls="a11yPanel" aria-label="Opções de acessibilidade">
      <svg viewBox="0 0 24 24" class="h-6 w-6" fill="currentColor" aria-hidden="true"><circle cx="12" cy="4" r="2"/><path d="M20 8.5l-5.5 1V21h-2v-5h-1v5h-2V9.5L4 8.5l.4-2c2.4.5 5 .8 7.6.8s5.2-.3 7.6-.8l.4 2z"/></svg>
    </button>
    <div id="a11yPanel" class="a11y-panel" role="group" aria-labelledby="a11yTitle" hidden>
      <p id="a11yTitle" class="a11y-title">Acessibilidade</p>
      <div class="a11y-row" role="group" aria-label="Tamanho do texto">
        <button type="button" data-a11y="font-down" aria-label="Diminuir tamanho do texto">A−</button>
        <button type="button" data-a11y="font-reset" aria-label="Tamanho do texto padrão">A</button>
        <button type="button" data-a11y="font-up" aria-label="Aumentar tamanho do texto">A+</button>
      </div>
      <button type="button" data-a11y="contrast" class="a11y-wide" aria-pressed="false">Alto contraste</button>
      <p class="a11y-status sr-only" aria-live="polite"></p>
    </div>`;
  // Logo depois do "pular para o conteúdo": fica no início da ordem de tabulação
  const skip = $('.skip-link');
  document.body.insertBefore(bar, skip ? skip.nextSibling : document.body.firstChild);

  const toggle = $('.a11y-toggle', bar);
  const panelEl = $('.a11y-panel', bar);
  const status = $('.a11y-status', bar);
  const btn = (name) => $(`[data-a11y="${name}"]`, bar);
  const announce = (msg) => { status.textContent = ''; setTimeout(() => { status.textContent = msg; }, 50); };

  // Abrir / fechar o painel
  const setOpen = (open, returnFocus = false) => {
    panelEl.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) $('button:not(:disabled)', panelEl)?.focus();
    else if (returnFocus) toggle.focus();
  };
  toggle.addEventListener('click', () => setOpen(panelEl.hidden));
  bar.addEventListener('keydown', e => { if (e.key === 'Escape' && !panelEl.hidden) { e.stopPropagation(); setOpen(false, true); } });
  document.addEventListener('click', e => { if (!panelEl.hidden && !bar.contains(e.target)) setOpen(false); });

  // Tamanho do texto
  const applyFont = (say) => {
    const pct = FONT_STEPS[fontIdx];
    document.documentElement.style.fontSize = pct === 100 ? '' : pct + '%';
    btn('font-down').disabled = fontIdx === 0;
    btn('font-up').disabled = fontIdx === FONT_STEPS.length - 1;
    if (!say) return; // carregamento inicial: só aplica, sem regravar
    store.set('a11y-font', String(pct));
    announce(`Tamanho do texto: ${Math.round(pct)}%`);
  };
  btn('font-down').addEventListener('click', () => { fontIdx = Math.max(0, fontIdx - 1); applyFont(true); });
  btn('font-up').addEventListener('click', () => { fontIdx = Math.min(FONT_STEPS.length - 1, fontIdx + 1); applyFont(true); });
  btn('font-reset').addEventListener('click', () => { fontIdx = 1; applyFont(true); });

  // Alto contraste
  const applyContrast = (say) => {
    document.body.classList.toggle('high-contrast', highContrast);
    btn('contrast').setAttribute('aria-pressed', String(highContrast));
    if (!say) return;
    store.set('a11y-contrast', highContrast ? '1' : '0');
    announce(highContrast ? 'Alto contraste ativado' : 'Alto contraste desativado');
  };
  btn('contrast').addEventListener('click', () => { highContrast = !highContrast; applyContrast(true); });

  applyFont(false);
  applyContrast(false);
})();
