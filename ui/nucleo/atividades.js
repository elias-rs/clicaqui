import { FRUTAS, COISAS, FORMAS, CORES, TRACOS, CAMINHOS } from './figuras.js';
import { ELENCO } from './elenco.js';
import { mistura, um, entre } from './mesa.js';
import { toca } from './som.js';

const NS = 'http://www.w3.org/2000/svg';
const no = (e, p, t) => {
  e.style.left = p.x + 'px';
  e.style.top = p.y + 'px';
  if (t) e.style.width = e.style.height = t + 'px';
};
const cara = (id, t) =>
  `<img alt="" src="capas/bichos/${id}.svg" width="${t}" height="${t}">`;
const solta = e => e.classList.add('some');
const caixa = e => ({ x: e.offsetLeft, y: e.offsetTop, w: e.offsetWidth, h: e.offsetHeight });
const treme = e => {
  e.classList.remove('nega');
  void e.offsetWidth;
  e.classList.add('nega');
};
// Arquivos de faz de conta, todos inventados para o treino
const ARQ = [
  ['Receita de bolo', 'texto'], ['Carta', 'texto'], ['Lista de compras', 'texto'], ['Recibo', 'texto'], ['Currículo', 'texto'],
  ['Praia', 'foto'], ['Aniversário', 'foto'], ['Jardim', 'foto'], ['Família', 'foto'], ['Cachorro', 'foto'],
  ['Forró', 'musica'], ['Samba', 'musica'], ['Canção de ninar', 'musica'],
  ['Contas do mês', 'planilha'], ['Notas da turma', 'planilha'], ['Horários', 'planilha']
];
const icone = (nome, tipo, cls = '') => `<span class="ico-a ${cls}">${COISAS[tipo]}<b>${nome}</b></span>`;

// ===== Mover sem clicar =====
export function apontar(A, p) {
  const t = A.tam(p.tam);
  A.meta(p.n);
  A.guia.pede('mover');
  let antes = { x: 0, y: 0 },
    canto = 0;
  const nova = () => {
    if (A.acabou) return;
    const m = t / 2 + 14,
      c = [[m, m], [A.W - m, A.H - m], [A.W - m, m], [m, A.H - m]][canto++ % 4],
      q = p.cantos ? { x: c[0], y: c[1] } : A.lugar(t, [antes], Math.min(3, A.W / t / 3)),
      e = A.poe('alvo surge' + (p.cara ? ' livre' : ''), COISAS[p.cara || (A.doce ? 'estrela' : 'alvo')] + '<svg class="giro-a" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" pathLength="100"/></svg>');
    antes = q;
    no(e, q, t);
    let dentro = false,
      v = 0;
    A.ouve(e, 'pointerenter', () => {
      dentro = true;
      A.comeca();
    });
    A.ouve(e, 'pointerleave', () => {
      dentro = false;
      if (v > 0.45 && v < 1) A.avisa('Quase! Fique parado em cima do alvo.', 'ruim');
    });
    const c1 = e.querySelector('.giro-a circle');
    A.quadro(dt => {
      if (v >= 1) return;
      v = entre(v + (dentro ? dt / (p.tempo / 1000) : -dt * 1.5), 0, 1);
      c1.style.strokeDashoffset = 100 - v * 100;
      if (v >= 1) {
        solta(e);
        setTimeout(() => e.remove(), 260);
        A.acerto(q.x, q.y);
        A.tempo(nova, 220);
      }
    });
  };
  A.avisa(p.cantos ? 'Leve o cursor até o alvo. Se a mesa acabar, levante o mouse e continue.' : 'Leve o cursor até o alvo e espere o anel fechar.');
  nova();
}

export function caminho(A, p) {
  A.meta(p.formas.length * 5);
  A.guia.pede('mover');
  let k = 0;
  const monta = () => {
    if (A.acabou) return;
    A.limpa();
    const W = A.W,
      H = A.H,
      larg = Math.max(34, p.larg * (A.ap.grande ? 1.3 : 1)),
      sx = (W - larg) / 100,
      sy = (H - larg) / 100,
      d = CAMINHOS[p.formas[k]].replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => (larg / 2 + x * sx).toFixed(1) + ' ' + (larg / 2 + y * sy).toFixed(1)),
      svg = A.poe('cobre', `<svg width="${W}" height="${H}"><path class="via" d="${d}" stroke-width="${larg}"/><path class="meio" d="${d}"/><path class="feito" d="${d}" stroke-width="${larg - 12}"/><circle class="chega" r="${larg / 2 - 3}"/><g class="chega-b"><path d="M-6 13V-13M-6 -12h17l-5 6 5 6h-17"/></g><g class="anda-c"><circle class="onda-c" r="${larg / 2 - 4}"/><circle r="${larg / 2 - 9}"/><path d="M-5-8l9 8-9 8"/></g></svg>`),
      via = svg.querySelector('.via'),
      feito = svg.querySelector('.feito'),
      bola = svg.querySelector('.anda-c'),
      T = via.getTotalLength(),
      Q = Math.ceil(T / 4),
      P = Array.from({ length: Q + 1 }, (_, i) => via.getPointAtLength((i / Q) * T));
    feito.style.strokeDasharray = T;
    const fim = P[Q];
    svg.querySelector('.chega').setAttribute('transform', `translate(${fim.x} ${fim.y})`);
    svg.querySelector('.chega-b').setAttribute('transform', `translate(${fim.x} ${fim.y})`);
    let i = 0,
      vai = false,
      foi = false,
      parte = 1;
    const pinta = () => {
      feito.style.strokeDashoffset = T - (i / Q) * T;
      const a = P[Math.min(Q, i + 2)],
        b = P[Math.max(0, i - 2)];
      bola.setAttribute('transform', `translate(${P[i].x} ${P[i].y}) rotate(${(Math.atan2(a.y - b.y, a.x - b.x) * 180) / Math.PI})`);
      bola.classList.toggle('espera', !vai);
    };
    pinta();
    A.avisa(k ? 'Agora este.' : 'Encoste na bolinha e siga a seta, sem sair do caminho.');
    A.ouve(A.el, 'pointermove', e => {
      if (foi) return;
      // Movimento rápido pula pontos: confere também os intermediários que o sistema guardou
      const L = e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e];
      for (const x of L) {
        const c = A.ponto(x);
        if (!vai) {
          if (Math.hypot(c.x - P[i].x, c.y - P[i].y) < larg / 2) {
            vai = true;
            A.comeca();
            toca('avanca');
          } else continue;
        }
        let m = 1e9,
          j = i;
        for (let q = Math.max(0, i - 14); q <= Math.min(Q, i + 34); q++) {
          const h = Math.hypot(c.x - P[q].x, c.y - P[q].y);
          if (h < m) {
            m = h;
            j = q;
          }
        }
        if (m > larg / 2 + 5) {
          vai = false;
          A.erro('Saiu do caminho. Volte para a bolinha.', c.x, c.y);
          break;
        }
        if (j > i) i = j;
        if (i > Q - 6) i = Q;
        while (!A.acabou && parte <= 5 && i >= (Q * parte) / 5) {
          parte++;
          if (i === Q && parte > 5) foi = true;
          A.acerto(P[i].x, P[i].y, { som: 'passo' });
        }
      }
      pinta();
      if (foi && ++k < p.formas.length) A.tempo(monta, 600);
    });
  };
  monta();
}

// ===== Cliques =====
export function clicar(A, p) {
  const t = A.tam(p.tam),
    G = p.gesto || 'esq',
    infinito = !!p.sem;
  A.meta(infinito ? 1e9 : p.n);
  const vivos = [];
  let feitos = 0,
    postos = 0,
    vez = 1;
  const pede = g => (g === 'misto' ? null : g);
  A.guia.pede(pede(G) || 'esq', [], G === 'misto' ? 'E é o esquerdo, D é o direito' : '');
  A.avisa(
    p.ordem
      ? 'Clique nos números em ordem, do 1 ao ' + p.n + '.'
      : { esq: 'Clique no alvo.', dir: 'Clique no alvo com o botão direito.', duplo: 'Clique duas vezes, bem rápido, sem mexer o mouse.', misto: 'Olhe a letra: E para esquerdo, D para direito.' }[G]
  );
  const nova = () => {
    if (A.acabou || (!infinito && postos >= p.n)) return;
    postos++;
    const g = G === 'misto' ? um(['esq', 'dir']) : G,
      q = A.lugar(t, vivos.length ? vivos.map(v => v.q) : [nova.ult || { x: -999, y: 0 }], p.ordem ? 1.08 : vivos.length ? 1.2 : 2),
      desenho = p.ordem ? '' : COISAS[p.cara || (A.doce ? 'estrela' : 'alvo')],
      e = A.poe(
        'alvo surge toca' + (p.cara ? ' livre' : '') + (p.ordem ? ' numero' : '') + (G === 'misto' ? ' letra ' + g : ''),
        G === 'misto' ? `<span>${g === 'dir' ? 'D' : 'E'}</span>` : p.ordem ? `<span>${postos}</span>` : desenho
      ),
      v = { q, e, g, n: postos, c: 0 };
    nova.ult = q;
    no(e, q, t);
    vivos.push(v);
    if (p.anda && !A.leve) {
      const a = Math.random() * 6.28;
      let vx = Math.cos(a) * p.anda,
        vy = Math.sin(a) * p.anda;
      A.quadro(dt => {
        if (v.foi) return;
        q.x += vx * dt;
        q.y += vy * dt;
        if (q.x < t / 2 || q.x > A.W - t / 2) vx = Math.abs(vx) * (q.x < t / 2 ? 1 : -1);
        if (q.y < t / 2 || q.y > A.H - t / 2) vy = Math.abs(vy) * (q.y < t / 2 ? 1 : -1);
        no(e, q);
      });
    }
  };
  const acha = c => vivos.filter(v => Math.hypot(v.q.x - c.x, v.q.y - c.y) <= t / 2 + 3).pop();
  A.ouve(A.el, 'pointerdown', e => aperta(e));
  // Com um botão já apertado, o outro não gera pointerdown
  A.ouve(A.el, 'mousedown', e => e.buttons & (e.buttons - 1) && aperta(e));
  function aperta(e) {
    if (e.button === 1) return;
    const c = A.ponto(e),
      v = acha(c),
      b = e.button === 2 ? 'dir' : 'esq';
    if (!v) return A.erro('Fora do alvo. Pare o cursor em cima dele e depois clique.', c.x, c.y);
    if (p.ordem && v.n !== vez) {
      treme(v.e);
      return A.erro('Agora é o número ' + vez + '.', c.x, c.y);
    }
    if (v.g === 'duplo') {
      if (b === 'dir') return A.erro('Use o botão esquerdo.', c.x, c.y);
      const h = Date.now();
      if (h - v.c > A.duplo) {
        if (v.c) {
          v.lento = (v.lento || 0) + 1;
          treme(v.e);
          A.erro('Um pouco mais rápido: clique, clique.', c.x, c.y);
        } else A.comeca();
        v.c = h;
        v.e.classList.add('meio-c');
        toca('toque');
        A.tempo(() => v.e.classList.remove('meio-c'), A.duplo);
        return;
      }
    } else if (v.g !== b) {
      treme(v.e);
      return A.erro(v.g === 'dir' ? 'Este é com o botão direito.' : 'Este é com o botão esquerdo.', c.x, c.y);
    }
    v.foi = true;
    vivos.splice(vivos.indexOf(v), 1);
    solta(v.e);
    setTimeout(() => v.e.remove(), 260);
    feitos++;
    vez++;
    A.acerto(c.x, c.y);
    if (!p.ordem && (!p.juntos || !vivos.length)) A.tempo(() => enche(), infinito ? 40 : 160);
  }
  const enche = () => {
    for (let i = 0; i < (p.ordem ? p.n : p.juntos || 1); i++) nova();
  };
  enche();
}

export function formulario(A, p) {
  A.meta(p.n);
  A.guia.pede('esq');
  const G = {
      caixa: ['Marque', ['Receber avisos', 'Lembrar de mim', 'Li e concordo', 'Tela cheia', 'Mostrar a hora', 'Salvar sozinho']],
      opcao: ['Escolha', ['Manhã', 'Tarde', 'Noite', 'Retrato', 'Paisagem', 'Colorido']],
      botao: ['Clique em', ['Salvar', 'Cancelar', 'Avançar', 'Voltar', 'Imprimir', 'Enviar']]
    },
    ord = mistura(Object.keys(G)),
    f = A.poe('ficha surge');
  let i = 0;
  const nova = () => {
    if (A.acabou) return;
    const k = ord[i++ % 3],
      ops = mistura(G[k][1]).slice(0, i > 5 ? 6 : 4),
      certo = um(ops);
    f.innerHTML = `<h3>${G[k][0]} <b>${certo}</b></h3><div class="ops ${k}">${ops.map(o => `<button type="button" class="${k === 'botao' ? 'pilula' : 'marca-o ' + k}">${k === 'botao' ? '' : '<i></i>'}${o}</button>`).join('')}</div>`;
    let ok = false;
    [...f.querySelectorAll('button')].forEach((b, j) =>
      A.ouve(b, 'click', e => {
        if (ok) return;
        const c = A.ponto(e);
        if (ops[j] !== certo) {
          treme(b);
          return A.erro('Procure por ' + certo + '.', c.x, c.y);
        }
        ok = true;
        b.classList.add('on');
        A.acerto(c.x, c.y);
        A.tempo(nova, 420);
      })
    );
  };
  A.avisa('Leia o pedido e clique na resposta.');
  nova();
}

const MENUS = {
  Arquivo: { Novo: ['Texto', 'Planilha', 'Pasta'], Abrir: ['Recente', 'Do computador', 'Do pen drive'], Salvar: ['Agora', 'Uma cópia'] },
  Editar: { Desfazer: null, Localizar: ['Palavra', 'Imagem'], Preencher: ['Para baixo', 'Para o lado'] },
  Inserir: { Imagem: ['Do computador', 'Da câmera'], Tabela: ['Pequena', 'Grande'], Página: ['Em branco', 'De rosto'] },
  Exibir: { Zoom: ['Aproximar', 'Afastar', 'Página inteira'], Régua: null, Tema: ['Claro', 'Escuro'] }
};
export function cascata(A, p) {
  A.meta(p.n);
  A.guia.pede('esq');
  const j = A.poe('janela-t grande-j surge', `<header><b>Meu documento</b><span class="bts"><i></i><i></i><i></i></span></header><nav class="barra-m"></nav><div class="papel-m"><i></i><i></i><i></i><i style="width: 55%"></i></div>`),
    nav = j.querySelector('nav');
  let alvo = [],
    aberto = null;
  const nova = () => {
    const a = um(Object.keys(MENUS)),
      b = um(Object.keys(MENUS[a])),
      c = MENUS[a][b] ? um(MENUS[a][b]) : null;
    if ([a, b, c].join() === alvo.join()) return nova();
    alvo = [a, b, c];
    A.avisa('Abra ' + alvo.filter(Boolean).join(', depois ') + '.');
  };
  const fecha = () => {
    j.querySelectorAll('.menu-m').forEach(m => m.remove());
    nav.querySelectorAll('button').forEach(b => b.classList.remove('on'));
    aberto = null;
  };
  const abre = (bt, nome) => {
    fecha();
    aberto = nome;
    bt.classList.add('on');
    const m = A.poe('menu-m', '', j);
    m.style.left = bt.offsetLeft + 'px';
    m.style.top = nav.offsetTop + nav.offsetHeight + 'px';
    Object.entries(MENUS[nome]).forEach(([n, sub]) => {
      const it = A.poe('', n + (sub ? '<u>›</u>' : ''), m, 'button');
      const mostra = () => {
        m.querySelectorAll('.menu-m').forEach(x => x.remove());
        m.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === it));
        if (!sub) return;
        const s = A.poe('menu-m sub', '', m);
        s.style.top = it.offsetTop - 6 + 'px';
        sub.forEach(x => A.ouve(A.poe('', x, s, 'button'), 'click', e => pega(e, [nome, n, x])));
      };
      A.ouve(it, 'pointerenter', mostra);
      A.ouve(it, 'click', e => (sub ? mostra() : pega(e, [nome, n, null])));
    });
  };
  const pega = (e, v) => {
    const c = A.ponto(e);
    e.stopPropagation();
    if (v.join() === alvo.join()) {
      fecha();
      A.acerto(c.x, c.y);
      if (!A.acabou) nova();
    } else A.erro('Era ' + alvo.filter(Boolean).join(' › ') + '. Tente de novo.', c.x, c.y);
  };
  Object.keys(MENUS).forEach(n => {
    const b = A.poe('', n, nav, 'button');
    A.ouve(b, 'click', e => {
      e.stopPropagation();
      A.comeca();
      toca('toque');
      aberto === n ? fecha() : abre(b, n);
    });
    A.ouve(b, 'pointerenter', () => aberto && aberto !== n && abre(b, n));
  });
  A.ouve(A.el, 'click', e => !e.target.closest('.menu-m') && fecha());
  nova();
}

// ===== Botão direito =====
const OPS = ['Abrir', 'Copiar', 'Renomear', 'Apagar', 'Imprimir'];
function menuEm(A, e, ops, pega) {
  A.el.querySelectorAll('.menu-d').forEach(m => m.remove());
  const c = A.ponto(e),
    m = A.poe('menu-m menu-d');
  ops.forEach(o =>
    A.ouve(A.poe('', o, m, 'button'), 'click', x => {
      x.stopPropagation();
      const q = A.ponto(x);
      m.remove();
      pega(o, q);
    })
  );
  m.style.left = Math.min(c.x, A.W - m.offsetWidth - 8) + 'px';
  m.style.top = Math.min(c.y, A.H - m.offsetHeight - 8) + 'px';
  toca('avanca');
  return m;
}
export function menu(A, p) {
  A.meta(p.n);
  const g = A.poe('grade-a surge'),
    L = mistura(ARQ).slice(0, A.W < 640 ? 6 : 8);
  let alvo = null;
  const nova = () => {
    const a = um(L),
      o = um(OPS);
    if (alvo && alvo[0] === a) return nova();
    alvo = [a, o];
    A.guia.pede('dir');
    A.avisa(`Botão direito em ${a[0]} e, no menu, ${o}.`);
  };
  L.forEach(a => {
    const e = A.poe('ic', icone(...a), g);
    A.ouve(e, 'pointerdown', ev => {
      ev.stopPropagation();
      const c = A.ponto(ev);
      if (ev.button !== 2) return A.erro('O menu abre com o botão direito.', c.x, c.y);
      A.comeca();
      menuEm(A, ev, OPS, (o, q) => {
        if (a === alvo[0] && o === alvo[1]) {
          A.acerto(q.x, q.y);
          if (!A.acabou) nova();
        } else {
          A.guia.pede('dir');
          A.erro(a === alvo[0] ? 'Neste menu, escolha ' + alvo[1] + '.' : 'O arquivo é ' + alvo[0][0] + '.', q.x, q.y);
        }
      });
      A.guia.pede('esq', [], 'Agora escolha com o esquerdo');
    });
  });
  A.ouve(A.el, 'pointerdown', e => {
    if (e.target.closest('.menu-d')) return;
    A.el.querySelectorAll('.menu-d').forEach(m => m.remove());
    A.guia.pede('dir');
  });
  nova();
}

// ===== Roda =====
export function medidor(A, p) {
  A.meta(p.n);
  A.guia.pede('roda');
  const e = A.poe('medidor surge', `<div class="tubo"><i class="zona"></i><i class="nivel"></i></div><div class="med-n"><b>50</b><span>volume</span></div>`),
    [z, nv] = e.querySelectorAll('i'),
    b = e.querySelector('b');
  let v = 50,
    m = 80,
    vist = 50,
    tempo = 0,
    esp = false;
  const nova = () => {
    let n;
    do n = 8 + Math.random() * 84;
    while (Math.abs(n - m) < 26);
    m = entre(n, p.faixa / 2 + 2, 98 - p.faixa / 2);
    z.style.bottom = m - p.faixa / 2 + '%';
    z.style.height = p.faixa + '%';
    esp = false;
    z.classList.remove('ok');
  };
  A.avisa('Gire a rodinha até o nível entrar na faixa e pare.');
  A.ouve(
    A.el,
    'wheel',
    x => {
      x.preventDefault();
      if (x.ctrlKey) return;
      A.comeca();
      v = entre(v - Math.sign(x.deltaY) * Math.min(6, Math.max(1.2, Math.abs(x.deltaY) / 22)), 0, 100);
      toca('passo', { vol: 0.35, tom: v / 9 });
    },
    { passive: false }
  );
  A.ouve(A.el, 'click', () => A.avisa('Aqui não precisa clicar: é só a rodinha.', 'ruim'));
  A.quadro(dt => {
    vist += (v - vist) * Math.min(1, dt * 14);
    nv.style.height = vist + '%';
    b.textContent = Math.round(vist);
    const dentro = Math.abs(v - m) <= p.faixa / 2;
    z.classList.toggle('perto', dentro);
    if (esp) return;
    if (!dentro && tempo > 0.12 && tempo < 0.6) A.erro('Passou da faixa. Gire mais devagar.');
    tempo = dentro ? tempo + dt : 0;
    if (tempo > 0.7) {
      esp = true;
      tempo = 0;
      z.classList.add('ok');
      A.acerto();
      A.tempo(nova, 450);
    }
  });
  nova();
}
const NOMES =
  'Abel Alice Amanda Aracy Benício Bianca Bruna Caetano Camila Cauã Cecília Clara Davi Débora Diego Dora Edu Elisa Emília Enzo Fábio Fátima Flávia Gabriel Gilda Giovana Heitor Helena Hugo Iara Igor Inês Isaac Jonas Joana Júlia Kauê Lara Leila Leonardo Lia Lucas Luísa Maitê Manuela Marcos Mariana Miguel Moacir Nair Nara Nelson Noemi Olga Otávio Paula Pedro Quirino Rafael Raimunda Rebeca Renato Rosa Samuel Sandra Sebastião Sofia Taís Teresa Tomás Ubirajara Valentina Vera Vicente Vitória Wagner Xavier Yara Yuri Zélia'.split(
    ' '
  );
const MESES = 'Janeiro Fevereiro Março Abril Maio Junho Julho Agosto Setembro Outubro Novembro Dezembro'.split(' ');
export function rolar(A, p) {
  A.meta(p.n);
  const lado = !!p.lado,
    bichos = p.bichos ? Object.keys(ELENCO).filter(b => b !== 'rita') : null,
    passo = NOMES.length / p.itens,
    L = bichos
      ? Array.from({ length: p.itens }, (_, i) => ({ nome: ELENCO[bichos[i % bichos.length]].nome, id: bichos[i % bichos.length], q: i + 1 }))
      : lado
        ? Array.from({ length: p.itens }, (_, i) => ({ nome: MESES[i % 12] + ' ' + (2024 + Math.floor(i / 12)) }))
        : Array.from({ length: Math.min(p.itens, NOMES.length) }, (_, i) => ({ nome: NOMES[Math.floor(i * Math.max(1, passo))] })),
    e = A.poe('rolo surge' + (lado ? ' lado' : '') + (bichos ? ' andares' : ''), L.map((x, i) => `<button type="button" data-i="${i}">${bichos ? `<small>${x.q}</small>${cara(x.id, 64)}` : lado ? '' : `<span class="foto f${i % 5}">${x.nome[0]}</span>`}<b>${x.nome}</b></button>`).join('')),
    pos = lado ? 'scrollLeft' : 'scrollTop';
  let alvo = -1;
  A.guia.pede('roda', lado ? ['Shift'] : [], lado ? 'Segure Shift e gire' : '');
  const vis = i => {
    const b = e.children[i],
      r = b.getBoundingClientRect(),
      R = e.getBoundingClientRect();
    return lado ? r.right > R.left && r.left < R.right : r.bottom > R.top && r.top < R.bottom;
  };
  const nova = () => {
    let i,
      q = 0;
    do i = Math.floor(Math.random() * (bichos ? Math.min(L.length, bichos.length) : L.length));
    while (vis(i) && q++ < 300);
    alvo = i;
    A.avisa(bichos ? `Ache ${L[i].nome} e clique.` : lado ? `Ache ${L[i].nome}. Segure Shift e gire a rodinha.` : `Ache ${L[i].nome} na lista e clique. Está em ordem alfabética.`);
  };
  A.ouve(
    A.el,
    'wheel',
    x => {
      x.preventDefault();
      if (x.ctrlKey) return;
      A.comeca();
      if (lado) {
        if (!x.shiftKey && Math.abs(x.deltaX) <= Math.abs(x.deltaY)) return A.avisa('Segure a tecla Shift enquanto gira.', 'ruim');
        e.scrollLeft += x.deltaX || x.deltaY;
      } else e.scrollTop += x.deltaY * (x.deltaMode ? 30 : 1);
    },
    { passive: false }
  );
  A.ouve(e, 'click', x => {
    const b = x.target.closest('button');
    if (!b) return;
    const i = Number(b.dataset.i),
      c = A.ponto(x);
    if (i !== alvo && L[i].nome !== L[alvo].nome) {
      treme(b);
      return A.erro('Esse é ' + L[i].nome + '. Procure ' + L[alvo].nome + '.', c.x, c.y);
    }
    b.classList.add('certo');
    A.acerto(c.x, c.y);
    A.tempo(() => {
      b.classList.remove('certo');
      nova();
    }, 350);
  });
  e[pos] = 0;
  A.tempo(nova, 30);
}
export function zoom(A, p) {
  A.meta(p.n);
  A.guia.pede('roda', ['Ctrl'], 'Segure Ctrl e gire');
  A.avisa('Segure Ctrl e gire a rodinha até a figura encostar na moldura.');
  const q = Math.min(A.W, A.H) * 0.34,
    m = A.poe('moldura'),
    f = A.poe('figura-z surge');
  let v = 1,
    a = 1.6,
    vist = 1,
    esp = false,
    tempo = 0;
  no(m, { x: A.W / 2, y: A.H / 2 });
  no(f, { x: A.W / 2, y: A.H / 2 }, q);
  const nova = () => {
    let n;
    do n = 0.4 + Math.random() * 2;
    while (Math.abs(n - v) < 0.45);
    a = n;
    m.style.width = m.style.height = q * a + 16 + 'px';
    f.innerHTML = um([...Object.values(FRUTAS), COISAS.flor, COISAS.peixe]);
    m.classList.remove('ok');
    esp = false;
  };
  A.ouve(
    A.el,
    'wheel',
    x => {
      x.preventDefault();
      if (!x.ctrlKey) return A.avisa('Falta segurar a tecla Ctrl.', 'ruim');
      A.comeca();
      v = entre(v * Math.exp(-Math.sign(x.deltaY) * Math.min(0.09, 0.02 + Math.abs(x.deltaY) / 1500)), 0.25, 2.7);
      toca('passo', { vol: 0.3, tom: v * 4 });
    },
    { passive: false }
  );
  A.quadro(dt => {
    vist += (v - vist) * Math.min(1, dt * 14);
    f.style.scale = vist;
    const d = Math.abs(v / a - 1) < p.folga;
    m.classList.toggle('perto', d);
    if (esp) return;
    tempo = d ? tempo + dt : 0;
    if (tempo > 0.55) {
      esp = true;
      tempo = 0;
      m.classList.add('ok');
      A.acerto(A.W / 2, A.H / 2);
      A.tempo(nova, 500);
    }
  });
  nova();
}

// ===== Segurar e arrastar =====
export function segurar(A, p) {
  A.meta(p.n);
  A.guia.pede('segurar');
  A.avisa(A.doce ? 'Segure o botão para encher. Solte quando chegar na faixa.' : 'Segure o botão até a barra entrar na faixa. Então solte.');
  const t = A.tam(150),
    e = A.poe('aperta-e surge', `<span class="aperta-f">${p.cara === 'balao' ? '<svg viewBox="0 0 64 80"><path d="M32 66c-3 6 4 7 0 13" fill="none" stroke="#8b7fa8" stroke-width="2"/><ellipse cx="32" cy="33" rx="26" ry="31" fill="#EE7A9A"/><path d="M27 63h10l-5-5z" fill="#D45B7F"/><ellipse cx="22" cy="21" rx="6" ry="9" fill="#fff" opacity=".5" transform="rotate(20 22 21)"/></svg>' : COISAS.alvo}</span><span class="regua"><i class="zona"></i><i class="nivel"></i></span>`),
    f = e.querySelector('.aperta-f'),
    [z, nv] = e.querySelectorAll('i');
  let v = 0,
    on = false,
    m = 70,
    esp = false,
    vel = 55;
  f.style.width = t + 'px';
  f.style.height = t * (p.cara ? 1.25 : 1) + 'px';
  const nova = () => {
    v = 0;
    esp = false;
    m = 35 + Math.random() * (92 - p.faixa / 2 - 35);
    vel = 32 + Math.random() * 20;
    z.style.left = m - p.faixa / 2 + '%';
    z.style.width = p.faixa + '%';
    z.classList.remove('ok');
  };
  const larga = c => {
    if (!on) return;
    on = false;
    if (Math.abs(v - m) <= p.faixa / 2) {
      esp = true;
      z.classList.add('ok');
      A.acerto(c && c.x, c && c.y);
      A.tempo(nova, 550);
    } else {
      A.erro(v < m ? 'Soltou cedo. Segure mais um pouco.' : 'Passou da faixa. Solte um pouco antes.');
      esp = true;
      A.tempo(nova, 450);
    }
  };
  A.ouve(f, 'pointerdown', x => {
    if (x.button || esp) return;
    f.setPointerCapture(x.pointerId);
    A.comeca();
    on = true;
    toca('avanca');
  });
  A.ouve(f, 'pointerup', x => larga(A.ponto(x)));
  A.ouve(f, 'pointercancel', () => larga());
  A.quadro(dt => {
    if (on) {
      v += vel * dt;
      if (v >= 100) larga();
    }
    nv.style.width = v + '%';
    f.style.scale = p.cara ? 0.55 + (v / 100) * 0.7 : on ? 0.94 : 1;
    z.classList.toggle('perto', on && Math.abs(v - m) <= p.faixa / 2);
  });
  nova();
}
// Liga o gesto de arrastar em uma peça. Devolve quem decide o que acontece ao soltar
export function arrasta(A, e, { pega, move, larga, forcaCtrl }) {
  let d = null;
  A.ouve(e, 'pointerdown', x => {
    if (x.button) return A.avisa('Para arrastar, use o botão esquerdo.', 'ruim');
    if (pega && pega(x) === false) return;
    x.stopPropagation();
    const c = A.ponto(x),
      b = caixa(e);
    d = { dx: c.x - b.x, dy: c.y - b.y, x0: b.x, y0: b.y, id: x.pointerId };
    e.setPointerCapture(x.pointerId);
    e.classList.add('na-mao');
    A.comeca();
    toca('avanca');
  });
  A.ouve(e, 'pointermove', x => {
    if (!d) return;
    const c = A.ponto(x);
    move ? move(c, d, x) : ((e.style.left = c.x - d.dx + 'px'), (e.style.top = c.y - d.dy + 'px'));
  });
  const fim = x => {
    if (!d) return;
    const k = d;
    d = null;
    e.classList.remove('na-mao');
    larga(A.ponto(x), k, x);
  };
  A.ouve(e, 'pointerup', fim);
  A.ouve(e, 'pointercancel', fim);
  return forcaCtrl;
}
const volta = (e, d) => {
  e.classList.add('volta-p');
  e.style.left = d.x0 + 'px';
  e.style.top = d.y0 + 'px';
  setTimeout(() => e.classList.remove('volta-p'), 300);
};
export function arrastar(A, p) {
  A.meta(p.n);
  A.guia.pede('arrasta', p.ctrl ? ['Ctrl'] : [], p.ctrl ? 'Segure Ctrl antes de soltar' : '');
  A.avisa(p.ctrl ? 'Leve uma cópia até a sombra: segure Ctrl até soltar o mouse. O original fica.' : 'Segure a peça, leve até a sombra igual e solte.');
  const T = p.frutas ? FRUTAS : FORMAS,
    nomes = Object.keys(T);
  let restam = p.n,
    rodada = 0;
  const monta = () => {
    if (A.acabou) return;
    A.limpa();
    const q = Math.min(restam, 4),
      t = Math.min(A.tam(p.tam), A.H / 2.6, A.W / (q + 1.4)),
      tipos = mistura(nomes).slice(0, q),
      ordem = p.sorte ? mistura(tipos) : tipos;
    let f = 0;
    const alvos = ordem.map((n, i) => {
      const s = A.poe('sombra-p' + (p.frutas ? ' fruta' : ''), T[n]);
      no(s, { x: (A.W / (q + 1)) * (i + 1), y: A.H * 0.25 }, t);
      return { n, s, x: (A.W / (q + 1)) * (i + 1), y: A.H * 0.25 };
    });
    tipos.forEach((n, i) => {
      const e = A.poe('peca-p surge', T[n]);
      e.style.color = CORES[(i + rodada) % 5];
      e.style.width = e.style.height = t + 'px';
      const x0 = (A.W / (q + 1)) * (i + 1) - t / 2,
        y0 = A.H * 0.75 - t / 2 + (p.sorte ? (i % 2 ? 1 : -1) * A.H * 0.05 : 0);
      e.style.left = x0 + 'px';
      e.style.top = y0 + 'px';
      let fant = null,
        ok = false;
      arrasta(A, e, {
        pega: () => {
          if (ok) return false;
          if (p.ctrl) {
            fant = A.poe('peca-p fica', T[n]);
            fant.style.cssText = e.style.cssText;
            A.el.insertBefore(fant, e);
          }
        },
        larga: (c, d, x) => {
          const m = { x: e.offsetLeft + t / 2, y: e.offsetTop + t / 2 },
            a = alvos.find(k => Math.hypot(k.x - m.x, k.y - m.y) < t * 0.55),
            certo = a && a.n === n;
          if (certo && (!p.ctrl || x.ctrlKey || x.metaKey)) {
            ok = true;
            e.classList.add('encaixa');
            e.style.left = a.x - t / 2 + 'px';
            e.style.top = a.y - t / 2 + 'px';
            a.s.classList.add('cheia');
            A.acerto(a.x, a.y);
            if (++f === q) {
              restam -= q;
              rodada++;
              if (restam > 0) A.tempo(monta, 700);
            }
            return;
          }
          if (fant) fant.remove();
          volta(e, d);
          if (a) A.erro(certo ? 'Faltou o Ctrl: sem ele, a peça é movida, não copiada.' : 'Esta sombra é de outra peça.', c.x, c.y);
          else A.erro('Solte em cima da sombra.', c.x, c.y);
        }
      });
    });
  };
  monta();
}
export function deslizar(A, p) {
  A.meta(p.n);
  A.guia.pede('arrasta');
  const N = ['Brilho', 'Volume', 'Velocidade', 'Contraste', 'Tamanho da letra'],
    f = A.poe('ficha surge desl');
  N.slice(0, p.n).forEach(nome => {
    const m = 5 * Math.round(2 + Math.random() * 16),
      l = A.poe('linha-d', `<span><b>${nome}</b> até <em>${m}</em></span><div class="trilho"><u style="left: ${m}%"></u><i></i><button type="button" aria-label="${nome}"></button></div><output>0</output>`, f),
      tr = l.querySelector('.trilho'),
      bt = l.querySelector('button'),
      ch = l.querySelector('i'),
      o = l.querySelector('output');
    let v = m > 50 ? 5 : 95,
      ok = false;
    const pinta = () => {
      bt.style.left = ch.style.width = v + '%';
      o.textContent = Math.round(v);
    };
    pinta();
    arrasta(A, bt, {
      pega: () => !ok,
      move: c => {
        const r = tr.getBoundingClientRect(),
          R = A.el.getBoundingClientRect();
        v = entre(((c.x - (r.left - R.left)) / r.width) * 100, 0, 100);
        pinta();
      },
      larga: c => {
        if (Math.abs(v - m) <= p.folga) {
          ok = true;
          v = m;
          pinta();
          l.classList.add('ok');
          A.acerto(c.x, c.y);
        } else A.erro('Leve ' + nome.toLowerCase() + ' até ' + m + '.', c.x, c.y);
      }
    });
  });
  A.avisa('Arraste cada botão até a marca.');
}
export function lacar(A, p) {
  A.meta(p.n);
  A.guia.pede('arrasta', [], 'Segure no vazio e puxe o laço');
  A.avisa('Comece no espaço vazio, segure e puxe até cercar só ' + (A.doce ? 'as estrelas.' : 'os alvos coloridos.'));
  const nova = () => {
    if (A.acabou) return;
    A.limpa();
    const C = p.colunas,
      R = p.linhas,
      w = rnd(1, Math.min(4, C - 1)),
      h = rnd(w === 1 ? 2 : 1, Math.min(3, R)),
      x0 = rnd(0, C - w),
      y0 = rnd(0, R - h),
      pw = A.W / (C + 0.6),
      ph = A.H / (R + 0.5),
      t = Math.min(pw, ph) * 0.56,
      P = [];
    for (let y = 0; y < R; y++)
      for (let x = 0; x < C; x++) {
        const e = A.poe('alvo laco', A.doce ? (dentro(x, y) ? COISAS.estrela : COISAS.flor) : COISAS.alvo),
          q = { x: pw * (x + 0.8), y: ph * (y + 0.75) };
        if (!dentro(x, y)) e.classList.add('cinza');
        no(e, q, t);
        P.push({ e, q, sim: dentro(x, y) });
      }
    function dentro(x, y) {
      return x >= x0 && x < x0 + w && y >= y0 && y < y0 + h;
    }
    A.P = P;
    A.t = t;
  };
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  nova();
  let i = null,
    r = null;
  const box = c => ({ x: Math.min(i.x, c.x), y: Math.min(i.y, c.y), X: Math.max(i.x, c.x), Y: Math.max(i.y, c.y) }),
    toca1 = (b, k) => k.q.x + A.t / 2 > b.x && k.q.x - A.t / 2 < b.X && k.q.y + A.t / 2 > b.y && k.q.y - A.t / 2 < b.Y;
  A.ouve(A.el, 'pointerdown', x => {
    if (x.button || i) return;
    const c = A.ponto(x);
    if (A.P.some(k => Math.hypot(k.q.x - c.x, k.q.y - c.y) < A.t / 2)) return A.erro('Comece no espaço vazio, fora dos desenhos.', c.x, c.y);
    A.el.setPointerCapture(x.pointerId);
    A.comeca();
    i = c;
    r = A.poe('laco-r');
  });
  A.ouve(A.el, 'pointermove', x => {
    if (!i) return;
    const b = box(A.ponto(x));
    Object.assign(r.style, { left: b.x + 'px', top: b.y + 'px', width: b.X - b.x + 'px', height: b.Y - b.y + 'px' });
    A.P.forEach(k => k.e.classList.toggle('pego', toca1(b, k)));
  });
  A.ouve(A.el, 'pointerup', x => {
    if (!i) return;
    const c = A.ponto(x),
      b = box(c);
    i = null;
    r.remove();
    const S = A.P.filter(k => toca1(b, k));
    A.P.forEach(k => k.e.classList.remove('pego'));
    if (S.length === A.P.filter(k => k.sim).length && S.every(k => k.sim)) {
      S.forEach(k => k.e.classList.add('some'));
      A.acerto(c.x, c.y);
      A.tempo(nova, 420);
    } else A.erro(S.some(k => !k.sim) ? 'O laço pegou alguém a mais.' : S.length ? 'Faltou alguém no laço.' : 'Segure e puxe na diagonal.', c.x, c.y);
  });
}
export function ligar(A, p) {
  const F = p.formas.map(f => TRACOS[f]);
  A.meta(F.reduce((a, f) => a + f.length - 1, 0));
  A.guia.pede('arrasta', [], 'Segure e passe por todos');
  let k = 0;
  const monta = () => {
    if (A.acabou) return;
    A.limpa();
    const f = F[k],
      l = Math.min(A.W, A.H * 1.15) * 0.86,
      r = Math.max(17, A.tam(38) / 2),
      m = r + 8,
      lx = Math.min(l * 1.1, A.W - 2 * m),
      ly = Math.min(l, A.H - 2 * m),
      X = f.map(q => ({ x: A.W / 2 + (q[0] / 100 - 0.5) * lx, y: A.H / 2 + (q[1] / 100 - 0.5) * ly })),
      ult = X.length - 1,
      e = A.poe(
        'cobre',
        `<svg width="${A.W}" height="${A.H}"><path class="pontilha" d="M${X.map(q => q.x + ' ' + q.y).join('L')}"/><path class="tinta-l"/><path class="elastico"/>${X.slice(0, ult).map((q, i) => `<g class="pt" transform="translate(${q.x} ${q.y})"><circle r="${r}"/><text dy=".36em">${i + 1}</text></g>`).join('')}</svg>`
      ),
      T = e.querySelector('.tinta-l'),
      E = e.querySelector('.elastico'),
      G = [...e.querySelectorAll('.pt')];
    let i = 0,
      on = false,
      foi = false;
    const marca = () => {
      G.forEach((g, j) => {
        g.classList.toggle('vez', j === (on ? (i + 1) % ult : i % ult));
        g.classList.toggle('foi', j <= i && (on || i > 0));
      });
      T.setAttribute('d', 'M' + X.slice(0, i + 1).map(q => q.x + ' ' + q.y).join('L'));
    };
    marca();
    A.avisa('Aperte no 1 e, sem soltar, passe pelos números em ordem.');
    A.ouve(A.el, 'pointerdown', x => {
      if (x.button || foi) return;
      const c = A.ponto(x);
      if (Math.hypot(c.x - X[i].x, c.y - X[i].y) > r * 1.5) return A.erro('Aperte em cima do número ' + ((i % ult) + 1) + '.', c.x, c.y);
      A.el.setPointerCapture(x.pointerId);
      A.comeca();
      on = true;
      toca('avanca');
      marca();
    });
    A.ouve(A.el, 'pointermove', x => {
      if (!on || foi) return;
      for (const y of x.getCoalescedEvents && x.getCoalescedEvents().length ? x.getCoalescedEvents() : [x]) {
        const c = A.ponto(y);
        E.setAttribute('d', `M${X[i].x} ${X[i].y}L${c.x} ${c.y}`);
        if (Math.hypot(c.x - X[i + 1].x, c.y - X[i + 1].y) < r * 1.25) {
          i++;
          foi = i === ult;
          A.acerto(X[i].x, X[i].y, { som: 'passo' });
          marca();
          if (foi) {
            on = false;
            E.removeAttribute('d');
            e.classList.add('pronto');
            if (++k < F.length) A.tempo(monta, 900);
            return;
          }
        }
      }
    });
    A.ouve(A.el, 'pointerup', x => {
      if (!on) return;
      on = false;
      E.removeAttribute('d');
      const c = A.ponto(x);
      marca();
      A.erro('Soltou antes do fim. Continue do número ' + ((i % ult) + 1) + '.', c.x, c.y);
    });
  };
  monta();
}

// ===== Texto =====
const TEXTOS = [
  'A feira da praça abre cedo. O cheiro de café chega antes do sol, e quem vende verdura já conhece o nome de cada freguês.',
  'O barco saiu devagar do porto. No meio do rio, a água ficou lisa como um espelho e mostrou as nuvens de cabeça para baixo.',
  'Minha avó guarda botões em uma lata azul. Cada botão lembra uma roupa, e cada roupa lembra uma história da família.',
  'O ônibus da escola passa às sete. No caminho, a turma conta as árvores floridas e aposta qual será a próxima a perder as folhas.',
  'A biblioteca do bairro ganhou uma janela nova. Agora a luz da tarde cai bem em cima da mesa onde ficam os livros de viagem.',
  'Choveu a noite inteira no sertão. De manhã, o açude tinha dobrado de tamanho e os sapos cantavam como se fosse festa.'
];
const limpo = t => t.replace(/\s+/g, ' ').trim();
const marcado = () => limpo(String(getSelection() || ''));
const desmarca = () => getSelection() && getSelection().removeAllRanges();
const frases = t => t.split(/(?<=\.)\s/);
function trecho(t) {
  const w = frases(t)[0].replace('.', '').split(' '),
    q = 2 + Math.floor(Math.random() * 3),
    i = Math.floor(Math.random() * Math.max(1, w.length - q));
  return w.slice(i, i + q).join(' ');
}
export function texto(A, p) {
  A.meta(p.n);
  const e = A.poe('folha-t surge'),
    T = mistura(TEXTOS);
  let i = 0,
    alvo = '',
    g = '';
  const nova = () => {
    if (A.acabou) return;
    desmarca();
    const a = T[i % T.length],
      b = T[(i + 1) % T.length];
    g = p.modo === 'trecho' ? 'trecho' : i % 2 ? 'paragrafo' : 'palavra';
    alvo = g === 'trecho' ? trecho(a) : g === 'paragrafo' ? a : um(a.match(/[\p{L}]{4,}/gu).filter(w => a.split(w).length === 2));
    const marca = `<mark>${alvo}</mark>`;
    e.innerHTML = `<p>${g === 'paragrafo' ? marca : a.replace(alvo, marca)}</p><p>${b}</p>`;
    A.avisa(
      g === 'trecho'
        ? 'Segure no começo do trecho destacado, arraste até o fim e solte.'
        : g === 'palavra'
          ? 'Dois cliques rápidos selecionam a palavra ' + alvo + '.'
          : 'Três cliques rápidos selecionam o parágrafo destacado.'
    );
    A.guia.pede(g === 'trecho' ? 'arrasta' : 'duplo', [], g === 'paragrafo' ? 'Três cliques rápidos' : '');
    i++;
  };
  let esp = 0;
  const confere = c => {
    clearTimeout(esp);
    const m = marcado();
    if (m === alvo || m === alvo + '.') {
      A.acerto(c.x, c.y);
      if (!A.acabou) A.tempo(nova, 500);
      return true;
    }
    return m;
  };
  A.ouve(A.el, 'mousedown', () => A.comeca());
  A.ouve(window, 'mouseup', x => {
    if (x.button) return;
    const c = A.ponto(x);
    // Nos cliques repetidos, espera a pessoa terminar antes de dizer que errou
    if (g === 'trecho') {
      const m = confere(c);
      if (m !== true && m) A.erro(m.length < alvo.length ? 'Faltou um pedaço do trecho.' : 'Selecionou outro pedaço. Mire no começo do destaque.', c.x, c.y);
    } else {
      if (confere(c) === true) return;
      clearTimeout(esp);
      esp = A.tempo(() => marcado() && marcado() !== alvo && A.erro(g === 'palavra' ? 'São dois cliques em cima da palavra.' : 'São três cliques em cima do parágrafo.', c.x, c.y), 650);
    }
  });
  nova();
}

// ===== Mouse com teclado =====
export function escolher(A, p) {
  A.meta(p.n * p.qtd);
  A.guia.pede('esq', ['Ctrl'], 'Segure Ctrl e clique em cada um');
  const nova = () => {
    if (A.acabou) return;
    A.limpa();
    const g = A.poe('grade-a surge'),
      q = A.W < 640 ? 6 : 10,
      L = A.doce ? mistura(Object.keys(FRUTAS).concat(Object.keys(FRUTAS))).slice(0, q) : mistura(ARQ).slice(0, q),
      sim = new Set(mistura(L.map((_, i) => i)).slice(0, p.qtd)),
      S = new Set();
    let antes = 0;
    const E = L.map((a, i) => {
      const e = A.poe('ic' + (sim.has(i) ? ' quer' : ''), A.doce ? `<span class="ico-a so">${FRUTAS[a]}</span>` : icone(...a), g);
      A.ouve(e, 'pointerdown', x => {
        if (x.button) return;
        x.stopPropagation();
        const c = A.ponto(x),
          ctrl = x.ctrlKey || x.metaKey;
        A.comeca();
        if (!sim.has(i)) {
          treme(e);
          return A.erro('Escolha só os que têm contorno.', c.x, c.y);
        }
        if (!ctrl && S.size) {
          S.clear();
          pinta();
          return A.erro('Sem o Ctrl, os outros são largados. Segure a tecla.', c.x, c.y);
        }
        if (S.has(i)) return;
        S.add(i);
        pinta();
        // Quem recomeça não ganha o mesmo acerto duas vezes
        if (S.size > antes) {
          antes = S.size;
          A.acerto(c.x, c.y, { som: 'passo' });
        } else toca('passo');
        if (S.size === sim.size) A.tempo(nova, 600);
      });
      return e;
    });
    const pinta = () => E.forEach((e, i) => e.classList.toggle('on', S.has(i)));
    A.avisa('Segure Ctrl e clique nos ' + p.qtd + ' que têm contorno.');
  };
  nova();
}
export function faixa(A, p) {
  A.meta(p.n);
  const nova = () => {
    if (A.acabou) return;
    A.limpa();
    const n = Math.max(6, Math.min(9, Math.floor((A.H - 50) / 50))),
      L = mistura(ARQ).slice(0, n),
      a = Math.floor(Math.random() * (n - 3)),
      b = Math.min(n - 1, a + 2 + Math.floor(Math.random() * (n - a - 2))),
      f = A.poe('lista-f surge');
    let i0 = -1;
    const E = L.map((x, i) => {
      const e = A.poe('ln' + (i >= a && i <= b ? ' quer' : ''), `${COISAS[x[1]]}<b>${x[0]}</b>`, f);
      A.ouve(e, 'pointerdown', ev => {
        if (ev.button) return;
        const c = A.ponto(ev);
        A.comeca();
        if (!ev.shiftKey || i0 < 0) {
          i0 = i;
          pinta(i, i);
          if (i !== a && i !== b) return A.erro('Comece por ' + L[a][0] + ', o primeiro do grupo.', c.x, c.y);
          toca('passo');
          A.guia.pede('esq', ['Shift'], 'Segure Shift e clique no último');
          A.avisa('Agora segure Shift e clique em ' + L[i === a ? b : a][0] + '.');
          return;
        }
        const [de, at] = [Math.min(i0, i), Math.max(i0, i)];
        pinta(de, at);
        if (de === a && at === b) {
          A.acerto(c.x, c.y);
          A.tempo(nova, 600);
        } else A.erro('O grupo vai de ' + L[a][0] + ' até ' + L[b][0] + '.', c.x, c.y);
      });
      return e;
    });
    const pinta = (x, y) => E.forEach((e, i) => e.classList.toggle('on', i >= x && i <= y));
    A.guia.pede('esq');
    A.avisa('Clique em ' + L[a][0] + '. Depois vem o Shift.');
  };
  nova();
}
export function copiar(A, p) {
  const corta = !!p.recorta,
    K = corta ? 'x' : 'c',
    N = corta ? 'X' : 'C',
    V = corta ? 'recorte' : 'copie';
  A.meta(p.n);
  // A área de transferência daqui é de faz de conta: nada sai do programa nem apaga o que a pessoa tinha copiado
  let clip = null,
    passo = 0,
    alvo = null,
    destino = false,
    seta = () => {};
  const etapa = i => {
    passo = i;
    seta(i);
    const arq = p.modo === 'arquivo',
      o = arq ? alvo[0] : 'o trecho destacado';
    A.avisa(
      [
        arq ? `Clique em ${o} para selecionar.` : 'Selecione o trecho destacado com o mouse.',
        `Agora aperte Ctrl e ${N}: ${V}.`,
        arq ? 'Clique dentro do pen drive.' : 'Clique no campo da direita.',
        'Aperte Ctrl e V para colar.'
      ][i]
    );
    if (i === 0) A.guia.pede(arq ? 'esq' : 'arrasta');
    if (i === 1) A.guia.pede('', ['Ctrl', N], corta ? 'Recortar' : 'Copiar');
    if (i === 2) A.guia.pede('esq');
    if (i === 3) A.guia.pede('', ['Ctrl', 'V'], 'Colar');
  };
  let sel = () => false,
    cola = () => {},
    recolhe = () => {};
  const T = mistura(TEXTOS);
  let r = 0;
  const novaT = () => {
    if (A.acabou) return;
    A.limpa();
    clip = null;
    destino = false;
    const t = T[r++ % T.length];
    alvo = trecho(t);
    const e = A.poe('dois surge', `<div class="folha-t"><p>${t.replace(alvo, `<mark>${alvo}</mark>`)}</p></div><div class="campo-c" tabindex="-1"><small>Cole aqui</small><p></p></div>`),
      d = e.querySelector('.campo-c');
    sel = () => marcado() === alvo;
    recolhe = () => corta && (e.querySelector('mark').textContent = '');
    cola = () => {
      d.querySelector('p').textContent = clip;
      d.classList.add('cheio');
    };
    A.ouve(window, 'mouseup', x => {
      if (x.button || !e.isConnected || passo > 1 || x.target.closest?.('.campo-c')) return;
      const m = marcado(),
        c = A.ponto(x);
      if (m === alvo) etapa(1);
      else if (m) {
        etapa(0);
        A.erro('Selecione só o trecho destacado.', c.x, c.y);
      }
    });
    A.ouve(d, 'pointerdown', x => {
      const c = A.ponto(x);
      if (passo < 2) return A.erro(passo ? `Antes, Ctrl e ${N}.` : 'Primeiro selecione o trecho.', c.x, c.y);
      x.preventDefault();
      desmarca();
      destino = true;
      d.classList.add('foco-c');
      etapa(3);
    });
    etapa(0);
  };
  const novaA = () => {
    if (A.acabou) return;
    A.limpa();
    clip = null;
    destino = false;
    const L = mistura(ARQ).slice(0, 6);
    alvo = um(L);
    const e = A.poe('dois surge', `<div class="pasta-j"><h3>Documentos</h3><div class="grade-a"></div></div><div class="pasta-j"><h3>Pen drive</h3><div class="grade-a"></div></div>`),
      [P1, P2] = e.children;
    let s = -1;
    const E = L.map((a, i) => {
      const x = A.poe('ic', icone(...a), P1.querySelector('.grade-a'));
      A.ouve(x, 'pointerdown', ev => {
        if (ev.button || passo > 1) return;
        const c = A.ponto(ev);
        A.comeca();
        s = i;
        E.forEach((k, j) => k.classList.toggle('on', j === i));
        P1.classList.add('foco-c');
        if (a === alvo) {
          toca('passo');
          etapa(1);
        } else {
          etapa(0);
          A.erro('O arquivo é ' + alvo[0] + '.', c.x, c.y);
        }
      });
      return x;
    });
    sel = () => s >= 0 && L[s] === alvo;
    recolhe = () => corta && E[s].classList.add('recortado');
    cola = () => {
      if (corta) E[s].remove();
      A.poe('ic on surge', icone(...alvo), P2.querySelector('.grade-a'));
    };
    A.ouve(P2, 'pointerdown', x => {
      const c = A.ponto(x);
      if (passo < 2) return A.erro(passo ? `Antes, Ctrl e ${N}.` : 'Primeiro clique no arquivo.', c.x, c.y);
      destino = true;
      P1.classList.remove('foco-c');
      P2.classList.add('foco-c');
      etapa(3);
    });
    etapa(0);
  };
  const nova = p.modo === 'arquivo' ? novaA : novaT;
  A.ouve(window, 'keydown', x => {
    if (!(x.ctrlKey || x.metaKey) || x.repeat) return;
    const k = x.key.toLowerCase();
    if (!/^[cxv]$/.test(k)) return;
    x.preventDefault();
    A.comeca();
    if (k === 'v') {
      if (!clip) return A.erro('Ainda não há nada copiado.');
      if (!destino) return A.erro('Clique antes no lugar onde vai colar.');
      if (passo !== 3) return;
      passo = 4;
      cola();
      A.acerto();
      A.tempo(nova, 800);
      return;
    }
    if (passo > 1) return;
    if (!sel()) return A.erro('Selecione antes de ' + (corta ? 'recortar.' : 'copiar.'));
    if (k !== K) return A.erro(corta ? 'Para recortar é Ctrl e X.' : 'Para copiar é Ctrl e C.');
    clip = p.modo === 'arquivo' ? alvo : marcado();
    recolhe();
    toca('passo');
    etapa(2);
  });
  nova();
}

// ===== Janelas =====
export function janela(A, p) {
  A.meta(p.faz.length);
  let i = 0,
    cx = null,
    contorno = null;
  const min = { w: 240, h: 150 },
    j = A.poe('janela-t surge', `<header><b>Bloco de notas</b><span class="bts"><button type="button" data-f="minimizar" aria-label="Minimizar"><svg viewBox="0 0 16 16"><path d="M3 11h10"/></svg></button><button type="button" data-f="maximizar" aria-label="Maximizar"><svg viewBox="0 0 16 16"><path d="M3.500 3.500h9v9h-9z"/></svg></button><button type="button" data-f="fechar" aria-label="Fechar"><svg viewBox="0 0 16 16"><path d="M3.500 3.500l9 9M12.500 3.500l-9 9"/></svg></button></span></header><div class="papel-m"><i></i><i></i><i style="width: 60%"></i></div><span class="canto"></span>`),
    barraT = A.poe('barra-t', `<button type="button">${COISAS.texto}<b>Bloco de notas</b></button>`),
    alt = A.H - 54;
  let cheia = false;
  const poe = b => Object.assign(j.style, { left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px' });
  const sorteia = () => ({ w: A.W * (0.34 + Math.random() * 0.2), h: alt * (0.42 + Math.random() * 0.2) });
  const base = () => {
    const s = sorteia();
    cx = { x: 20 + Math.random() * (A.W - s.w - 40), y: 14 + Math.random() * (alt - s.h - 28), w: s.w, h: s.h };
    cheia = false;
    j.classList.remove('cheia', 'some', 'abaixo');
    poe(cx);
  };
  const nova = () => {
    if (contorno) contorno.remove();
    contorno = null;
    if (A.acabou || i >= p.faz.length) return;
    const f = p.faz[i];
    if (j.classList.contains('some') || j.classList.contains('abaixo')) base();
    if (cheia && /mover|tamanho|maximizar/.test(f)) base();
    if (f === 'mover' || f === 'tamanho') {
      let c;
      do {
        c =
          f === 'mover'
            ? { ...cx, x: 10 + Math.random() * (A.W - cx.w - 20), y: 10 + Math.random() * (alt - cx.h - 20) }
            : { ...cx, w: entre(cx.w * (0.65 + Math.random() * 0.9), min.w, A.W - cx.x - 10), h: entre(cx.h * (0.65 + Math.random() * 0.9), min.h, alt - cx.y - 8) };
        if (f === 'tamanho' && A.W - cx.x < min.w + 90) base();
      } while (f === 'mover' ? Math.hypot(c.x - cx.x, c.y - cx.y) < 110 : Math.abs(c.w - cx.w) + Math.abs(c.h - cx.h) < 70);
      contorno = A.poe('contorno');
      contorno.alvo = c;
      Object.assign(contorno.style, { left: c.x + 'px', top: c.y + 'px', width: c.w + 'px', height: c.h + 'px' });
    }
    j.dataset.faz = f;
    A.guia.pede(/mover|tamanho/.test(f) ? 'arrasta' : 'esq');
    A.avisa(
      {
        mover: 'Segure na barra do alto da janela e leve até o contorno.',
        tamanho: 'Segure no canto de baixo, à direita, e puxe até o contorno.',
        maximizar: 'Clique no quadrado: a janela ocupa a tela toda.',
        restaurar: 'Clique no quadrado de novo: ela volta ao tamanho de antes.',
        minimizar: 'Clique no traço: a janela se recolhe na barra de baixo.',
        voltar: 'Clique em Bloco de notas, na barra de baixo, para trazer de volta.',
        fechar: 'Clique no X para fechar.'
      }[f]
    );
  };
  const fez = c => {
    i++;
    A.acerto(c.x, c.y);
    A.tempo(nova, 550);
  };
  const solta1 = (c, tol) => {
    const f = p.faz[i],
      a = contorno && contorno.alvo;
    if (!a) return;
    const perto = f === 'mover' ? Math.hypot(cx.x - a.x, cx.y - a.y) < tol : Math.abs(cx.w - a.w) < tol && Math.abs(cx.h - a.h) < tol;
    if (perto) {
      cx = { ...a };
      j.classList.add('volta-j');
      poe(cx);
      setTimeout(() => j.classList.remove('volta-j'), 250);
      fez(c);
    } else A.erro('Leve até encostar no contorno.', c.x, c.y);
  };
  const h = j.querySelector('header');
  let ini = null;
  arrasta(A, h, {
    pega: x => {
      if (x.target.closest('button') || cheia) return false;
      ini = { ...cx, p: A.ponto(x) };
    },
    move: c => {
      cx.x = entre(ini.x + c.x - ini.p.x, -cx.w * 0.4, A.W - 60);
      cx.y = entre(ini.y + c.y - ini.p.y, 0, alt - 30);
      poe(cx);
    },
    larga: c => (p.faz[i] === 'mover' ? solta1(c, A.ap.grande ? 34 : 24) : Math.hypot(c.x - ini.p.x, c.y - ini.p.y) > 12 && p.faz[i] !== 'tamanho' && A.avisa('Agora o pedido é outro. Leia a frase acima.', 'ruim'))
  });
  arrasta(A, j.querySelector('.canto'), {
    pega: x => {
      if (cheia) return false;
      ini = { ...cx, p: A.ponto(x) };
    },
    move: c => {
      cx.w = Math.max(min.w * 0.8, ini.w + c.x - ini.p.x);
      cx.h = Math.max(min.h * 0.8, ini.h + c.y - ini.p.y);
      poe(cx);
    },
    larga: c => p.faz[i] === 'tamanho' && solta1(c, A.ap.grande ? 34 : 24)
  });
  j.querySelectorAll('.bts button').forEach(b =>
    A.ouve(b, 'click', x => {
      const c = A.ponto(x),
        k = b.dataset.f === 'maximizar' && cheia ? 'restaurar' : b.dataset.f;
      A.comeca();
      if (k !== p.faz[i]) {
        treme(b);
        return A.erro({ minimizar: 'O traço minimiza.', maximizar: 'O quadrado maximiza.', restaurar: 'O quadrado restaura.', fechar: 'O X fecha.' }[k] + ' O pedido é outro.', c.x, c.y);
      }
      j.classList.add('volta-j');
      setTimeout(() => j.classList.remove('volta-j'), 300);
      if (k === 'maximizar') {
        cheia = true;
        j.classList.add('cheia');
        poe({ x: 0, y: 0, w: A.W, h: alt });
      } else if (k === 'restaurar') {
        cheia = false;
        j.classList.remove('cheia');
        poe(cx);
      } else if (k === 'fechar') j.classList.add('some');
      else j.classList.add('abaixo');
      fez(c);
    })
  );
  A.ouve(barraT.querySelector('button'), 'click', () => j.classList.contains('abaixo') && base());
  base();
  nova();
}

// ===== Mesa de trabalho =====
export function mesa(A, p) {
  A.meta(p.faz.length);
  const cel = { w: 112, h: 104 },
    C = Math.max(4, Math.floor((A.W - 16) / cel.w)),
    R = Math.max(2, Math.floor((A.H - 16) / cel.h)),
    I = [];
  let i = 0,
    alvo = null,
    sel = new Set();
  const livre = () => {
    for (let q = 0; q < 200; q++) {
      const x = Math.floor(Math.random() * C),
        y = Math.floor(Math.random() * R);
      if (!I.some(k => k.cx === x && k.cy === y)) return { x, y };
    }
    return null;
  };
  const poe = (nome, tipo, on) => {
    const q = on || livre();
    if (!q) return null;
    const e = A.poe('ic solto surge', icone(nome, tipo)),
      o = { nome, tipo, e, cx: q.x, cy: q.y };
    e.style.left = 8 + q.x * cel.w + 'px';
    e.style.top = 8 + q.y * cel.h + 'px';
    I.push(o);
    let t0 = 0,
      ini = null;
    arrasta(A, e, {
      pega: x => {
        ini = A.ponto(x);
        ini.ctrl = x.ctrlKey || x.metaKey;
        A.el.querySelectorAll('.menu-d').forEach(m => m.remove());
      },
      larga: (c, d) => {
        const andou = Math.hypot(c.x - ini.x, c.y - ini.y) > 14;
        if (andou) {
          e.style.pointerEvents = 'none';
          const s = I.find(k => k !== o && /pasta|lixeira/.test(k.tipo) && c.x > k.e.offsetLeft && c.x < k.e.offsetLeft + cel.w && c.y > k.e.offsetTop && c.y < k.e.offsetTop + cel.h);
          e.style.pointerEvents = '';
          return s ? soltou(o, s, c, d) : (volta(e, d), A.erro('Solte bem em cima do destino.', c.x, c.y));
        }
        e.style.left = d.x0 + 'px';
        e.style.top = d.y0 + 'px';
        clicou(o, ini.ctrl, c);
        const h = Date.now();
        if (h - t0 < A.duplo) abriu(o, c);
        t0 = h;
      }
    });
    return o;
  };
  const tira = o => {
    I.splice(I.indexOf(o), 1);
    solta(o.e);
    setTimeout(() => o.e.remove(), 250);
  };
  const pinta = () => I.forEach(k => k.e.classList.toggle('on', sel.has(k)));
  const fez = c => {
    i++;
    sel.clear();
    pinta();
    A.acerto(c.x, c.y);
    A.tempo(nova, 600);
  };
  const espera = () => i < p.faz.length && alvo;
  const clicou = (o, ctrl, c) => {
    if (!espera()) return;
    if (!ctrl) sel.clear();
    sel.add(o);
    pinta();
    toca('toque');
    if (p.faz[i] !== 'varios') return;
    const S = alvo.varios;
    if (!S.includes(o)) {
      sel.delete(o);
      pinta();
      return A.erro('Esse não faz parte do grupo.', c.x, c.y);
    }
    if (sel.size === S.length) fez(c);
    else if (!ctrl && alvo.ja) A.erro('Segure Ctrl para manter os que já estão marcados.', c.x, c.y);
    alvo.ja = true;
  };
  const abriu = (o, c) => {
    if (!espera() || p.faz[i] !== 'abrir') return;
    if (o !== alvo.o) return A.erro('A pasta é ' + alvo.o.nome + '.', c.x, c.y);
    const j = A.poe('janela-t abriu surge', `<header><b>${o.nome}</b></header><div class="grade-a">${mistura(ARQ).slice(0, 4).map(a => icone(...a)).join('')}</div>`);
    A.tempo(() => {
      solta(j);
      setTimeout(() => j.remove(), 250);
    }, 900);
    fez(c);
  };
  const soltou = (o, s, c, d) => {
    if (espera() && /pasta|lixo/.test(p.faz[i]) && o === alvo.o && s === alvo.s) {
      tira(o);
      s.e.classList.add('engole');
      setTimeout(() => s.e.classList.remove('engole'), 350);
      return fez(c);
    }
    volta(o.e, d);
    A.erro(espera() && alvo.o === o && alvo.s ? 'O destino é ' + alvo.s.nome + '.' : 'Leia o pedido: ainda não é a vez deste.', c.x, c.y);
  };
  const lixo = poe('Lixeira', 'lixeira', { x: C - 1, y: R - 1 });
  const NP = ['Trabalho', 'Escola', 'Viagem', 'Casa', 'Saúde', 'Fotos'];
  poe(NP[0], 'pasta');
  poe(NP[1], 'pasta');
  const F = mistura(ARQ),
    cabe = Math.min(8, C * R - 5);
  while (I.length < cabe) poe(...F.pop());
  const arqs = () => I.filter(k => !/pasta|lixeira/.test(k.tipo)),
    pastas = () => I.filter(k => k.tipo === 'pasta');
  const nova = () => {
    if (A.acabou || i >= p.faz.length) return;
    const f = p.faz[i];
    while (arqs().length < 5 && F.length && poe(...F.pop()));
    alvo = { o: um(arqs()) };
    if (f === 'lixo') {
      alvo.s = lixo;
      A.avisa(`Arraste ${alvo.o.nome} até a Lixeira.`);
      A.guia.pede('arrasta');
    } else if (f === 'pasta') {
      alvo.s = um(pastas());
      A.avisa(`Arraste ${alvo.o.nome} até a pasta ${alvo.s.nome}.`);
      A.guia.pede('arrasta');
    } else if (f === 'abrir') {
      alvo.o = um(pastas());
      A.avisa(`Abra a pasta ${alvo.o.nome} com dois cliques.`);
      A.guia.pede('duplo');
    } else if (f === 'nova') {
      A.avisa('Botão direito no espaço vazio e, no menu, Nova pasta.');
      A.guia.pede('dir');
    } else {
      alvo.varios = mistura(arqs()).slice(0, 3);
      A.avisa('Com Ctrl, selecione ' + alvo.varios.map(k => k.nome).join(', ').replace(/, ([^,]*)$/, ' e $1') + '.');
      A.guia.pede('esq', ['Ctrl'], 'Segure Ctrl e clique');
    }
  };
  A.ouve(A.el, 'pointerdown', x => {
    if (x.target.closest('.ic, .menu-d, .janela-t')) return;
    const c = A.ponto(x);
    A.comeca();
    A.el.querySelectorAll('.menu-d').forEach(m => m.remove());
    sel.clear();
    pinta();
    if (x.button !== 2) return p.faz[i] === 'nova' && A.erro('É com o botão direito.', c.x, c.y);
    menuEm(A, x, ['Exibir', 'Atualizar', 'Nova pasta', 'Personalizar'], (o, q) => {
      if (p.faz[i] !== 'nova') return A.avisa('Agora o pedido é outro.', 'ruim');
      if (o !== 'Nova pasta') return A.erro('Escolha Nova pasta.', q.x, q.y);
      if (pastas().length >= 4) tira(pastas()[0]);
      poe(NP.find(n => !I.some(k => k.nome === n)), 'pasta');
      fez(q);
    });
  });
  A.ouve(A.el, 'contextmenu', x => x.target.closest('.ic') && p.faz[i] === 'nova' && A.avisa('Clique onde não há nenhum ícone.', 'ruim'));
  nova();
}
