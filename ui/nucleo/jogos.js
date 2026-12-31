import { FRUTAS, COISAS } from './figuras.js';
import { ELENCO, Bicho } from './elenco.js';
import { cria } from './desenho.js';
import { mistura, um, entre } from './mesa.js';
import { arrasta } from './atividades.js';
import { toca } from './som.js';

// ===== Minigames: tela cheia, barra de vida e poções. O erro tira vida; a poção devolve =====
const cara = (id, t, c = '') => `<img class="${c}" alt="" src="capas/bichos/${id}.svg" width="${t}" height="${t}">`;
const POCAO = '<svg viewBox="0 0 64 64"><path d="M25 6h14v5l-3 2v9c9 4 15 11 15 20 0 11-8 17-19 17s-19-6-19-17c0-9 6-16 15-20v-9l-3-2z" fill="#E9F6FF" stroke="#8FB9D8" stroke-width="2.500"/><path d="M16 38c5 4 9-3 16 0s11 1 16-1c4 12-3 19-16 19s-20-7-16-18z" fill="#F46F86"/><circle cx="26" cy="46" r="3" fill="#fff" opacity=".6"/><circle cx="36" cy="49" r="2" fill="#fff" opacity=".6"/></svg>';
function prepara(A, meta, cls) {
  A.meta(meta);
  A.el.classList.add('jogo-t', cls);
  A.vida = 100;
  A.conta(A);
  A.fere = (q, txt, x, y) => {
    if (A.acabou) return;
    A.vida = Math.max(0, A.vida - (A.ap.grande ? q * 0.7 : q));
    A.erro(txt, x, y);
    toca('dano', { vol: 0.7 });
    if (!A.vida) A.termina(true);
  };
  A.cura = (x, y) => {
    A.vida = Math.min(100, A.vida + 30);
    A.faisca(x, y, '#F46F86');
    toca('luz');
    A.avisa('Vida recuperada!', 'bom');
    A.conta(A);
  };
  A.forca = () => A.feitos / A.total;
}
const morro = (W, H, y, c, k = 1) => `<path d="M0 ${H * y} C${W * 0.2} ${H * (y - 0.12 * k)} ${W * 0.36} ${H * (y + 0.05 * k)} ${W * 0.52} ${H * (y - 0.04 * k)} S${W * 0.84} ${H * (y - 0.13 * k)} ${W} ${H * (y - 0.02)} V${H} H0Z" fill="${c}"/>`;
const pinheiro = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-14" width="10" height="16" rx="3" fill="#6B4A35"/><path d="M0-104l26 42H14l22 32H20l20 24h-80l20-24h-16l22-32h-12z" fill="${c}" stroke="${c}" stroke-width="6" stroke-linejoin="round"/></g>`;
const arvores = (W, y, q, s, c) => Array.from({ length: q }, (_, i) => pinheiro((W / q) * (i + 0.5) + ((i * 53) % 40) - 20, y + ((i * 31) % 18), s * (0.8 + ((i * 7) % 5) / 10), c)).join('');
const cena = (A, d) => A.poe('fundo-j', `<svg width="${A.W}" height="${A.H}" preserveAspectRatio="none">${d}</svg>`);

export function vagalumes(A) {
  prepara(A, 20, 'noite');
  const W = A.W,
    H = A.H;
  cena(A, `<defs><linearGradient id="ceu-n" x2="0" y2="1"><stop stop-color="#1d2750"/><stop offset=".7" stop-color="#3d4a86"/><stop offset="1" stop-color="#5f6aa8"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#ceu-n)"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97.3) % W}" cy="${(i * 61.7) % (H * 0.6)}" r="${1 + (i % 3) * 0.6}" fill="#fff" opacity="${0.3 + (i % 4) * 0.15}"/>`).join('')}<circle cx="${W * 0.84}" cy="${H * 0.18}" r="38" fill="#FFF1C4"/><circle cx="${W * 0.84 + 15}" cy="${H * 0.18 - 8}" r="34" fill="#27325f"/>${morro(W, H, 0.78, '#2b3a66')}${arvores(W, H * 0.9, 9, 1.1, '#22315a')}${morro(W, H, 0.92, '#1c2848', 0.6)}`);
  A.guia.pede('mover', [], 'Só mova, sem clicar');
  A.avisa('Passe a rede nos vaga-lumes. Fuja das vespas.');
  const rede = A.poe('rede', '<svg viewBox="0 0 120 150"><path d="M60 92v52" stroke="#C98B4E" stroke-width="8" stroke-linecap="round"/><path d="M18 50c0 34 20 58 42 58s42-24 42-58" fill="#ffffff30" stroke="#ffffffa0" stroke-width="2"/><path d="M34 52l14 50M60 52v56M86 52l-14 50M22 70h76M30 88h60" stroke="#ffffff70" stroke-width="1.500" fill="none"/><ellipse cx="60" cy="48" rx="44" ry="17" fill="#ffffff20" stroke="#E7B36F" stroke-width="6"/></svg>'),
    V = [];
  let m = { x: W / 2, y: H / 2 },
    r = A.tam(46),
    proxP = 9;
  rede.style.width = r * 2.2 + 'px';
  const nasce = tipo => {
    const q = A.lugar(60, [m], 3),
      e = A.poe('voa ' + tipo, tipo === 'vespa' ? '<svg viewBox="0 0 64 64"><g class="asa-j" fill="#dff0ff" opacity=".8"><ellipse cx="26" cy="18" rx="9" ry="15" transform="rotate(-24 26 18)"/><ellipse cx="40" cy="17" rx="8" ry="14" transform="rotate(16 40 17)"/></g><ellipse cx="32" cy="38" rx="21" ry="14" fill="#FFC93C"/><path d="M28 25v26M37 25v26M46 28v20" stroke="#3A2A20" stroke-width="5"/><path d="M53 38l9 1-9 3z" fill="#3A2A20"/><circle cx="17" cy="35" r="3" fill="#3A2A20"/><path d="M12 30l7 2" stroke="#3A2A20" stroke-width="2.500"/></svg>' : tipo === 'pocao' ? POCAO : '<i class="brilho"></i><svg viewBox="0 0 64 64"><g class="asa-j" fill="#cfe4ff" opacity=".7"><ellipse cx="24" cy="24" rx="8" ry="14" transform="rotate(-38 24 24)"/><ellipse cx="40" cy="24" rx="8" ry="14" transform="rotate(38 40 24)"/></g><ellipse cx="32" cy="42" rx="9" ry="13" fill="#FFF07A"/><circle cx="32" cy="26" r="8" fill="#5B4A6B"/><circle cx="29" cy="25" r="1.800" fill="#fff"/><circle cx="35" cy="25" r="1.800" fill="#fff"/></svg>');
    V.push({ e, tipo, x: q.x, y: q.y, a: Math.random() * 6, v: 40 + Math.random() * 40, t: 0 });
  };
  for (let i = 0; i < 6; i++) nasce('luz');
  A.ouve(A.el, 'pointermove', e => {
    m = A.ponto(e);
    A.comeca();
  });
  let vs = 0;
  A.quadro(dt => {
    rede.style.transform = `translate(${m.x - r * 1.1}px, ${m.y - r * 0.9}px)`;
    while (V.filter(v => v.tipo === 'luz').length < 6) nasce('luz');
    const quer = A.feitos > 3 ? 1 + Math.floor(A.forca() * 3) : 0;
    if (vs < quer) {
      vs++;
      nasce('vespa');
    }
    if (A.vida < 70 && (proxP -= dt) < 0) {
      proxP = 14;
      nasce('pocao');
    }
    V.slice().forEach(v => {
      v.t += dt;
      v.a += (Math.random() - 0.5) * 5 * dt * 2;
      const vel = v.tipo === 'vespa' ? 60 + A.forca() * 60 : v.v;
      v.x += Math.cos(v.a) * vel * dt;
      v.y += Math.sin(v.a) * vel * dt;
      if (v.x < 30 || v.x > W - 30 || v.y < 60 || v.y > H - 40) {
        v.a = Math.atan2(H / 2 - v.y, W / 2 - v.x) + (Math.random() - 0.5);
        v.x = entre(v.x, 30, W - 30);
        v.y = entre(v.y, 60, H - 40);
      }
      v.e.style.transform = `translate(${v.x - 32}px, ${v.y - 32}px) scaleX(${Math.cos(v.a) > 0 && v.tipo === 'vespa' ? -1 : 1})`;
      if (v.t < 0.6 || Math.hypot(v.x - m.x, v.y - m.y) > r * 0.95) return;
      if (v.tipo === 'vespa') {
        if (v.fere > v.t) return;
        v.fere = v.t + 1.5;
        v.a = Math.atan2(v.y - m.y, v.x - m.x);
        return A.fere(18, 'Ai, a vespa! Desvie dela.', v.x, v.y);
      }
      V.splice(V.indexOf(v), 1);
      v.e.remove();
      v.tipo === 'pocao' ? A.cura(v.x, v.y) : A.acerto(v.x, v.y, { som: 'luz' });
    });
  });
}

export function bolhas(A) {
  prepara(A, 24, 'mar');
  const W = A.W,
    H = A.H;
  cena(A, `<defs><linearGradient id="mar-j" x2="0" y2="1"><stop stop-color="#8fdcf0"/><stop offset="1" stop-color="#2f86bd"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#mar-j)"/>${[0.1, 0.34, 0.62, 0.85].map(x => `<path d="M${W * x} 0L${W * x + 90} 0L${W * x - 40} ${H}L${W * x - 190} ${H}Z" fill="#fff" opacity=".09"/>`).join('')}${morro(W, H, 0.93, '#E9CF9A', 0.4)}${Array.from({ length: 13 }, (_, i) => `<path class="alga" style="animation-delay: ${-i * 0.4}s" d="M${(W / 13) * (i + 0.5)} ${H} c-14 -40 14 -60 0 -${80 + ((i * 37) % 60)} c18 30 -4 60 12 ${80 + ((i * 37) % 60)}z" fill="${['#3AA88A', '#2E8F7C', '#5BC09A'][i % 3]}"/>`).join('')}`);
  A.guia.pede('esq');
  A.avisa('Estoure as bolhas com peixe. Não toque no ouriço.');
  const V = [];
  let prox = 0,
    proxP = 8;
  const nasce = tipo => {
    const t = A.tam(tipo === 'peixe' ? 96 : 84),
      e = A.poe('bolha-j ' + tipo, tipo === 'peixe' ? COISAS.peixe : tipo === 'pocao' ? POCAO : '<svg viewBox="0 0 64 64"><path d="M32 4l5 13 12-8-2 14 14-1-9 11 9 9-14 1 3 13-12-6-6 12-6-12-12 6 3-13-14-1 9-9-9-11 14 1-2-14 12 8z" fill="#5B4A82"/><circle cx="32" cy="34" r="15" fill="#7A66AC"/><circle cx="26" cy="32" r="3" fill="#fff"/><circle cx="38" cy="32" r="3" fill="#fff"/><path d="M26 41q6-5 12 0" stroke="#fff" stroke-width="2.500" fill="none"/></svg>');
    e.style.width = e.style.height = t + 'px';
    V.push({ e, tipo, t, x: t / 2 + 10 + Math.random() * (W - t - 20), y: H + t / 2, a: Math.random() * 6, v: (52 + Math.random() * 26) * (1 + A.forca() * 0.9) });
  };
  A.ouve(A.el, 'pointerdown', x => {
    if (x.button) return;
    const c = A.ponto(x),
      v = V.filter(k => Math.hypot(k.x - c.x, k.y - c.y) < k.t / 2 + 5).pop();
    A.comeca();
    if (!v) return A.erro('Pare o cursor na bolha e clique.', c.x, c.y);
    V.splice(V.indexOf(v), 1);
    v.e.remove();
    if (v.tipo === 'peixe') {
      A.acerto(c.x, c.y, { som: 'ploc' });
      const f = A.poe('peixe-l', COISAS.peixe);
      Object.assign(f.style, { left: v.x - 30 + 'px', top: v.y - 30 + 'px' });
      setTimeout(() => f.remove(), 1200);
    } else if (v.tipo === 'pocao') A.cura(c.x, c.y);
    else A.fere(20, 'Era o ouriço!', c.x, c.y);
  });
  A.quadro(dt => {
    if ((prox -= dt) < 0) {
      prox = 1.5 - A.forca() * 0.7;
      nasce(A.feitos > 4 && Math.random() < 0.22 + A.forca() * 0.1 ? 'ourico' : 'peixe');
    }
    if (A.vida < 70 && (proxP -= dt) < 0) {
      proxP = 12;
      nasce('pocao');
    }
    V.slice().forEach(v => {
      v.a += dt * 1.6;
      v.y -= v.v * dt;
      const x = v.x + Math.sin(v.a) * 14;
      v.e.style.transform = `translate(${x - v.t / 2}px, ${v.y - v.t / 2}px)`;
      if (v.y < -v.t / 2) {
        V.splice(V.indexOf(v), 1);
        v.e.remove();
        if (v.tipo === 'peixe') A.fere(9, 'Uma bolha fugiu.');
      }
    });
  });
}

export function cesta(A) {
  prepara(A, 15, 'pomar');
  const W = A.W,
    H = A.H,
    nomes = mistura(Object.keys(FRUTAS)).slice(0, 3);
  cena(A, `<defs><linearGradient id="ceu-p" x2="0" y2="1"><stop stop-color="#bfe8fb"/><stop offset="1" stop-color="#f2fbe9"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#ceu-p)"/>${morro(W, H, 0.6, '#bfe3a4')}${morro(W, H, 0.74, '#9fd286', 0.6)}<rect x="${W * 0.47}" y="${H * 0.36}" width="${W * 0.06}" height="${H * 0.42}" rx="14" fill="#9A6B45"/>${[[0.2, 0.26, 0.17], [0.36, 0.16, 0.19], [0.5, 0.24, 0.2], [0.66, 0.15, 0.19], [0.81, 0.27, 0.16], [0.5, 0.08, 0.2]].map((c, i) => `<ellipse cx="${W * c[0]}" cy="${H * c[1]}" rx="${W * c[2]}" ry="${H * 0.22}" fill="${i % 2 ? '#6FBF6B' : '#5FB062'}"/>`).join('')}<rect y="${H * 0.84}" width="${W}" height="${H * 0.16}" fill="#86c26f"/>`);
  A.guia.pede('arrasta');
  A.avisa('Arraste cada fruta até a cesta dela, antes que caia.');
  const t = Math.min(A.tam(84), W / 8),
    cw = Math.min(W * 0.24, 210),
    B = nomes.map((n, i) => {
      const e = A.poe('cesta-j', `<svg viewBox="0 0 160 100"><path d="M10 36h140l-15 52a12 12 0 0 1-12 9H37a12 12 0 0 1-12-9z" fill="#D9A15C"/><path d="M18 52h124M23 68h114M28 84h104M44 36l8 60M80 36v60M116 36l-8 60" stroke="#B57C3B" stroke-width="4" fill="none"/><rect x="4" y="27" width="152" height="16" rx="8" fill="#E8B878"/></svg><span>${FRUTAS[n]}</span>`);
      const x = W * (0.2 + i * 0.3);
      Object.assign(e.style, { left: x - cw / 2 + 'px', bottom: '8px', width: cw + 'px' });
      return { n, e, x };
    }),
    V = [];
  let prox = 0,
    proxP = 9;
  const nasce = pocao => {
    const q = { x: W * (0.12 + Math.random() * 0.76), y: H * (0.12 + Math.random() * 0.24) };
    if (V.some(v => !v.foi && Math.hypot(v.x - q.x, v.y - q.y) < t)) return;
    const n = pocao ? '' : um(nomes),
      e = A.poe('fruta-j surge', pocao ? POCAO : FRUTAS[n]),
      v = { e, n, ...q, vida: 11 - A.forca() * 4, vy: 0 };
    Object.assign(e.style, { left: q.x - t / 2 + 'px', top: q.y - t / 2 + 'px', width: t + 'px', height: t + 'px' });
    if (pocao) {
      A.ouve(e, 'pointerdown', x => {
        const c = A.ponto(x);
        v.foi = true;
        e.remove();
        A.cura(c.x, c.y);
      });
    } else
      arrasta(A, e, {
        pega: () => {
          v.mao = true;
          v.vy = 0;
        },
        larga: c => {
          v.mao = false;
          const b = B.find(k => Math.abs(k.x - c.x) < cw / 2 && c.y > H * 0.68);
          if (b && b.n === n) {
            v.foi = true;
            solta2(e);
            b.e.classList.remove('ganha');
            void b.e.offsetWidth;
            b.e.classList.add('ganha');
            return A.acerto(c.x, c.y);
          }
          if (b) A.fere(12, 'Essa cesta é de outra fruta.', c.x, c.y);
          v.x = e.offsetLeft + t / 2;
          v.y = e.offsetTop + t / 2;
          v.cai = true;
        }
      });
    V.push(v);
  };
  const solta2 = e => {
    e.classList.add('some');
    setTimeout(() => e.remove(), 250);
  };
  A.quadro(dt => {
    const vivas = V.filter(v => !v.foi);
    if ((prox -= dt) < 0 && vivas.length < 6) {
      prox = 2.5 - A.forca() * 1.1;
      nasce();
    }
    if (A.vida < 70 && (proxP -= dt) < 0) {
      proxP = 13;
      nasce(true);
    }
    vivas.forEach(v => {
      if (v.mao || !v.n) return;
      v.vida -= dt;
      v.e.classList.toggle('treme-f', v.vida < 3 && !v.cai);
      if (v.vida < 0) v.cai = true;
      if (!v.cai) return;
      v.vy += 620 * dt;
      v.y += v.vy * dt;
      v.e.style.top = v.y - t / 2 + 'px';
      if (v.y > H * 0.88) {
        v.foi = true;
        solta2(v.e);
        A.fere(9, 'Uma fruta caiu.');
      }
    });
  });
}

export function elevador(A) {
  prepara(A, 8, 'predio');
  const W = A.W,
    H = A.H,
    N = 7,
    h = H / N,
    pw = Math.min(W * 0.72, 760),
    px = (W - pw) / 2,
    poco = px + pw * 0.44,
    ew = Math.min(h * 1.15, pw * 0.14);
  cena(A, `<defs><linearGradient id="ceu-e" x2="0" y2="1"><stop stop-color="#a9d5f7"/><stop offset="1" stop-color="#ffe9cf"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#ceu-e)"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${(W / 9) * i}" y="${H * (0.45 + ((i * 17) % 30) / 100)}" width="${W / 9 - 8}" height="${H}" rx="6" fill="#c3cfe6" opacity=".7"/>`).join('')}<rect x="${px - 12}" y="-10" width="${pw + 24}" height="${H + 20}" rx="10" fill="#E88F7A"/>${Array.from({ length: N }, (_, i) => `<rect x="${px}" y="${i * h + 4}" width="${pw}" height="${h - 8}" rx="6" fill="${i % 2 ? '#FFE9D2' : '#FFF3E2'}"/><rect x="${px + pw * 0.05}" y="${i * h + h * 0.2}" width="${pw * 0.09}" height="${h * 0.42}" rx="5" fill="#bfe3f5" stroke="#fff" stroke-width="3"/><rect x="${px + pw * 0.86}" y="${i * h + h * 0.2}" width="${pw * 0.09}" height="${h * 0.42}" rx="5" fill="#bfe3f5" stroke="#fff" stroke-width="3"/><text x="${px + pw * 0.4}" y="${i * h + h * 0.6}" text-anchor="middle" font-size="${h * 0.3}" font-weight="700" fill="#C46A55" font-family="Quicksand">${N - i}</text>`).join('')}<rect x="${poco - 5}" y="0" width="${ew + 10}" height="${H}" fill="#5B4A6B"/>`);
  A.guia.pede('roda');
  A.avisa('Gire a rodinha para levar o elevador até quem está esperando.');
  const e = A.poe('elev-j', '<i></i><span></span>'),
    dentro = e.querySelector('span'),
    cab = A.poe('cabo-j');
  Object.assign(e.style, { left: poco + 'px', width: ew + 'px', height: h - 8 + 'px' });
  Object.assign(cab.style, { left: poco + ew / 2 - 2 + 'px' });
  let pos = 0,
    vis = 0,
    parado = 0,
    pass = null,
    leva = null,
    ids = mistura(Object.keys(ELENCO).filter(b => b !== 'rita')),
    k = 0,
    esp = 0;
  const andar = () => Math.round(vis);
  const chega = () => {
    let a;
    do a = Math.floor(Math.random() * N);
    while (Math.abs(a - andar()) < 2);
    const id = ids[k++ % ids.length],
      x = A.poe('fila-j surge', cara(id, h * 0.86) + '<u><i></i></u>');
    Object.assign(x.style, { left: poco + ew + 14 + 'px', top: (N - 1 - a) * h + h * 0.08 + 'px' });
    pass = { id, a, e: x, t: 1, max: 15 - A.forca() * 5 };
    A.avisa(`${ELENCO[id].nome} espera no andar ${a + 1}.`);
  };
  chega();
  A.ouve(
    A.el,
    'wheel',
    x => {
      x.preventDefault();
      if (x.ctrlKey) return;
      A.comeca();
      pos = entre(pos - Math.sign(x.deltaY) * Math.min(0.5, Math.max(0.1, Math.abs(x.deltaY) / 260)), 0, N - 1);
      parado = 0;
      toca('passo', { vol: 0.3, tom: pos * 2 });
    },
    { passive: false }
  );
  A.quadro(dt => {
    parado += dt;
    // Parou perto de um andar: encaixa nele
    if (parado > 0.35) pos += (Math.round(pos) - pos) * Math.min(1, dt * 8);
    vis += (pos - vis) * Math.min(1, dt * 9);
    const y = (N - 1 - vis) * h + 4;
    e.style.transform = `translateY(${y}px)`;
    cab.style.height = y + 'px';
    if ((esp -= dt) > 0) return;
    const certo = Math.abs(vis - Math.round(vis)) < 0.12 && parado > 0.4;
    if (pass) {
      if (A.ini) pass.t -= dt / pass.max;
      pass.e.querySelector('u i').style.width = Math.max(0, pass.t * 100) + '%';
      if (certo && andar() === pass.a) {
        const id = pass.id;
        pass.e.remove();
        pass = null;
        let b;
        do b = Math.floor(Math.random() * N);
        while (Math.abs(b - andar()) < 2);
        leva = { id, b };
        dentro.innerHTML = cara(id, h * 0.7) + `<b>${b + 1}</b>`;
        toca('avanca');
        A.avisa(`${ELENCO[id].nome} quer ir ao andar ${b + 1}.`);
        esp = 0.4;
      } else if (pass.t <= 0) {
        pass.t = 1;
        A.fere(18, 'Demorou! Ele ainda está esperando.');
      }
    } else if (leva && certo && andar() === leva.b) {
      dentro.innerHTML = '';
      const s = A.poe('fila-j sai', cara(leva.id, h * 0.86));
      Object.assign(s.style, { left: poco + ew + 14 + 'px', top: (N - 1 - leva.b) * h + h * 0.08 + 'px' });
      setTimeout(() => s.remove(), 1300);
      leva = null;
      A.acerto(poco + ew / 2, y + h / 2);
      if (A.vida < 70) A.cura(poco + ew / 2, y + h / 2);
      if (!A.acabou) A.tempo(chega, 900);
    }
  });
}

export function detetive(A) {
  prepara(A, 8, 'mata');
  const W = A.W,
    H = A.H;
  cena(A, `<defs><linearGradient id="ceu-m" x2="0" y2="1"><stop stop-color="#d9f0dc"/><stop offset="1" stop-color="#a9d8a2"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#ceu-m)"/>${arvores(W, H * 0.4, 11, 1.5, '#9CCB9A')}${morro(W, H, 0.42, '#8CC586', 0.5)}${arvores(W, H * 0.52, 7, 1.9, '#6FB178')}${morro(W, H, 0.56, '#7ABB73', 0.4)}<rect y="${H * 0.6}" width="${W}" height="${H * 0.4}" fill="#7ABB73"/>`);
  A.guia.pede('dir', [], 'Direito espia, esquerdo pega');
  const C = W < 700 ? 3 : 5,
    R = 2,
    t = Math.min(W / (C + 0.6), H / 2.7, A.tam(200) * 1.2),
    M = [];
  for (let y = 0; y < R; y++)
    for (let x = 0; x < C; x++) {
      const e = A.poe('moita', `<span></span><svg viewBox="0 0 160 110"><path d="M12 106c-14-10-10-36 8-38-4-24 20-36 34-24 6-20 38-24 48-4 18-10 38 6 32 26 20 2 24 30 10 40z" fill="${(x + y) % 2 ? '#3F9A5A' : '#4BA765'}"/><path d="M36 74q8-10 18-4M84 62q10-10 20-2M112 84q8-8 16-2M60 92q8-8 16-2" stroke="#2F7D47" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`);
      Object.assign(e.style, { left: (W / C) * (x + 0.5) - t / 2 + 'px', top: H * (0.26 + y * 0.36) + 'px', width: t + 'px', height: t * 0.92 + 'px' });
      M.push({ e, id: null });
    }
  let alvo = null,
    tr = false,
    pistas = 0;
  const nova = () => {
    if (A.acabou) return;
    tr = false;
    pistas = 0;
    const q = Math.min(M.length - 1, 3 + Math.floor(A.forca() * 5)),
      ids = mistura(Object.keys(ELENCO).filter(b => b !== 'rita')).slice(0, q),
      lug = mistura(M);
    M.forEach(m => {
      m.id = null;
      m.e.classList.remove('espia', 'achou');
      m.e.querySelector('span').innerHTML = '';
    });
    ids.forEach((id, i) => {
      lug[i].id = id;
      lug[i].e.querySelector('span').innerHTML = cara(id, t * 0.74);
    });
    alvo = ids[0];
    A.avisa(`Quem pegou as frutas foi ${ELENCO[alvo].nome}. Espie com o botão direito e pegue com o esquerdo.`);
    A.poe('procura', cara(alvo, 74) + `<b>${ELENCO[alvo].nome}</b>`);
    [...A.el.querySelectorAll('.procura')].slice(0, -1).forEach(x => x.remove());
  };
  M.forEach(m =>
    A.ouve(m.e, 'pointerdown', x => {
      if (tr) return;
      const c = A.ponto(x);
      A.comeca();
      if (x.button === 2) {
        M.forEach(k => k !== m && k.e.classList.remove('espia'));
        m.e.classList.add('espia');
        pistas++;
        toca(m.id ? 'pula' : 'passo');
        A.guia.pede(m.id === alvo ? 'esq' : 'dir', [], m.id === alvo ? 'Achou! Pegue com o esquerdo' : 'Continue espiando');
        A.tempo(() => m.e.classList.remove('espia'), 1500);
      } else if (!x.button) {
        if (m.id === alvo) {
          tr = true;
          m.e.classList.add('espia', 'achou');
          A.acerto(c.x, c.y);
          if (A.vida < 70 && pistas <= 3) A.cura(c.x, c.y);
          A.tempo(nova, 1100);
        } else A.fere(20, m.id ? ELENCO[m.id].nome + ' não pegou nada!' : 'Não há ninguém aqui. Espie antes.', c.x, c.y);
      }
    })
  );
  nova();
}

export function voo(A) {
  prepara(A, 18, 'ceu-v');
  const W = A.W,
    H = A.H;
  cena(A, `<defs><linearGradient id="ceu-a" x2="0" y2="1"><stop stop-color="#7cc3f5"/><stop offset=".75" stop-color="#cfeefd"/><stop offset="1" stop-color="#fdf1d8"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#ceu-a)"/><circle cx="${W * 0.86}" cy="${H * 0.17}" r="44" fill="#FFE48A"/><circle cx="${W * 0.86}" cy="${H * 0.17}" r="62" fill="#FFE48A" opacity=".3"/>${morro(W, H, 0.86, '#a9dba0')}${morro(W, H, 0.93, '#86c77f', 0.5)}`);
  A.guia.pede('segurar', [], 'Segure para subir, solte para descer');
  A.avisa('Segure o botão para subir. Pegue as estrelas e fuja das nuvens escuras.');
  const b = A.poe('balao-v', `<svg viewBox="0 0 150 250"><g class="cesto"></g><path d="M52 150l8 46M98 150l-8 46" stroke="#8D6A3B" stroke-width="3"/><path d="M75 6c42 0 66 30 66 66 0 34-30 58-46 82H55C39 130 9 106 9 72 9 36 33 6 75 6z" fill="#F0718F"/><path d="M75 6c18 0 28 30 28 66 0 34-12 58-18 82H65c-6-24-18-48-18-82C47 36 57 6 75 6z" fill="#FFD05A"/><path d="M34 30c-10 12-14 26-13 42" stroke="#fff" stroke-opacity=".55" stroke-width="7" fill="none" stroke-linecap="round"/><g class="passageiro" transform="translate(75 226) scale(.42)"></g><path d="M52 194h46l-5 38a8 8 0 0 1-8 7H65a8 8 0 0 1-8-7z" fill="#D9A15C"/><path d="M53 206h44M55 219h40" stroke="#B57C3B" stroke-width="3"/><rect x="48" y="190" width="54" height="9" rx="4.500" fill="#E8B878"/></svg>`),
    P = new Bicho(b.querySelector('.passageiro'), 'nico', {}),
    V = [];
  const bw = Math.min(118, H * 0.2);
  b.style.width = bw + 'px';
  let y = H * 0.5,
    vy = 0,
    on = false,
    prox = 0,
    ult = H / 2,
    imune = 0,
    proxP = 12;
  A.ouve(A.el, 'pointerdown', e => {
    if (e.button) return;
    A.comeca();
    on = true;
    toca('lanca', { vol: 0.4 });
  });
  A.ouve(window, 'pointerup', () => (on = false));
  A.ouve(window, 'pointercancel', () => (on = false));
  const nasce = tipo => {
    const e = A.poe('passa-j ' + tipo, tipo === 'estrela' ? COISAS.estrela : tipo === 'pocao' ? POCAO : '<svg viewBox="0 0 120 80"><path d="M28 62a20 20 0 0 1-2-40 27 27 0 0 1 50-6 22 22 0 0 1 28 20 14 14 0 0 1-6 26z" fill="#6E7A9A"/><circle cx="48" cy="40" r="4" fill="#fff"/><circle cx="72" cy="40" r="4" fill="#fff"/><path d="M50 54q10-8 20 0M42 32l10 4M78 32l-10 4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>');
    ult = entre(ult + (Math.random() - 0.5) * H * 0.55, H * 0.14, H * 0.78);
    const q = tipo === 'nuvem' ? entre(ult + (Math.random() < 0.5 ? -1 : 1) * H * 0.3, H * 0.1, H * 0.84) : ult;
    V.push({ e, tipo, x: W + 70, y: q, r: tipo === 'nuvem' ? 44 : 30 });
  };
  A.quadro((dt, t) => {
    P.desenha(dt, A.leve);
    if (A.ini) {
      vy += (on ? -430 : 330) * dt;
      vy = entre(vy, -230, 210);
      y += vy * dt;
      if (y < H * 0.13 || y > H * 0.86) {
        y = entre(y, H * 0.13, H * 0.86);
        vy = 0;
      }
    } else y = H * 0.5 + Math.sin(t * 1.5) * 8;
    const bx = W * 0.22;
    b.style.transform = `translate(${bx - bw / 2}px, ${y - bw * 0.7}px) rotate(${entre(vy / 40, -6, 6)}deg)`;
    if (!A.ini) return;
    imune -= dt;
    b.classList.toggle('imune', imune > 0);
    if ((prox -= dt) < 0) {
      prox = 1.35 - A.forca() * 0.35;
      nasce('estrela');
      if (A.feitos > 2 && Math.random() < 0.35 + A.forca() * 0.35) nasce('nuvem');
    }
    if (A.vida < 70 && (proxP -= dt) < 0) {
      proxP = 14;
      nasce('pocao');
    }
    const vel = 190 + A.forca() * 110;
    V.slice().forEach(v => {
      v.x -= vel * dt;
      v.e.style.transform = `translate(${v.x}px, ${v.y}px) translate(-50%, -50%)`;
      const d = Math.hypot(v.x - bx, (v.y - y) * 0.75);
      if (d < v.r + bw * 0.36) {
        if (v.tipo === 'nuvem') {
          if (imune > 0) return;
          imune = 1.6;
          P.sente('susto', 1);
          return A.fere(18, 'Nuvem escura! Solte ou segure para desviar.', v.x, v.y);
        }
        V.splice(V.indexOf(v), 1);
        v.e.remove();
        P.sente('feliz', 1);
        v.tipo === 'pocao' ? A.cura(v.x, v.y) : A.acerto(v.x, v.y, { som: 'luz' });
      } else if (v.x < -80) {
        V.splice(V.indexOf(v), 1);
        v.e.remove();
        if (v.tipo === 'estrela') A.fere(3, 'Uma estrela passou.');
      }
    });
  });
}
