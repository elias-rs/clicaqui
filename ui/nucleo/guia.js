// O mouse desenhado ao lado da atividade: mostra o gesto pedido e repete, ao vivo, o que a mão está fazendo.
const TONS = { neutra: 'light-dark(#ffffff, #E4EDE7)', claro: '#EBBC9F', medio: '#CF9670', moreno: '#9C6543', escuro: '#63402E' };
// Mão direita sobre o mouse. A esquerda é a mesma, espelhada
const MAO = `<g class="mao-m"><path class="palma" d="M54 322 C50 292 40 268 33 246 C27 228 20 207 20 194 C20 183 34 179 41 189 C49 201 54 214 60 220 L59 138 C58 114 62 96 74 95 C86 95 90 110 91 130 L94 172 C95 176 101 176 102 172 L107 122 C109 103 114 90 126 91 C138 93 140 109 138 128 L134 178 C135 183 141 183 143 179 L152 146 C156 131 161 122 170 125 C180 128 180 142 177 155 L168 196 C168 201 173 202 176 198 L183 182 C188 171 194 167 201 171 C208 176 206 187 202 198 C194 222 190 246 180 266 C172 284 170 302 170 322"/>
<path class="unha" d="M66 110 C66 101 82 101 83 110 L83 118 C81 125 68 125 66 118Z"/><path class="unha" d="M117 106 C118 97 133 99 133 108 L132 116 C130 122 118 121 117 114Z"/><path class="unha" d="M160 137 C162 130 174 133 173 140 L171 146 C168 151 159 149 159 143Z"/><path class="unha" d="M190 181 C193 176 201 180 200 185 L198 190 C195 193 188 190 189 186Z"/><path class="unha" d="M25 196 C25 189 35 187 38 193 L41 199 C40 205 31 207 28 203Z"/>
<path class="ruga" d="M68 150q7 4 15 0M70 156q6 3 12 0M114 146q8 4 15 0M115 152q6 3 13 0M52 236q10 10 12 24"/></g>`;
const RATO = `<svg viewBox="0 0 220 322" class="rato" aria-hidden="true"><defs><linearGradient id="corpo-r" x2="0" y2="1"><stop stop-color="var(--r1)"/><stop offset="1" stop-color="var(--r2)"/></linearGradient><linearGradient id="some-m" x2="0" y2="1"><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="fim-m"><rect width="220" height="322" fill="url(#some-m)"/></mask></defs>
<path class="fio" d="M108 66 C108 40 132 40 130 4"/>
<g class="corpo"><path d="M54 128 C54 86 76 64 108 64 C140 64 162 86 162 128 L162 226 C162 266 142 290 108 290 C74 290 54 266 54 226Z" fill="url(#corpo-r)" class="casco"/>
<path class="bt esq" d="M57 158 L57 128 C57 90 76 68 105 67 L105 158Z"/><path class="bt dir" d="M111 158 L111 67 C140 68 159 90 159 128 L159 158Z"/>
<rect class="roda-c" x="100" y="86" width="16" height="42" rx="8"/><g class="roda"><path d="M103 95h10M103 101h10M103 107h10M103 113h10M103 119h10"/></g></g>
<g mask="url(#fim-m)">MAO</g>
<g class="setas-r"><path d="M108 80v-14M102 71l6-6 6 6"/><path d="M108 134v14M102 143l6 6 6-6"/></g>
<g class="setas-m"><path d="M30 60l-16 0M20 53l-7 7 7 7M186 60l16 0M196 53l7 7-7 7"/></g></svg>`;
const PAD = `<svg viewBox="0 0 220 180" class="rato pad" aria-hidden="true"><rect class="casco" x="14" y="14" width="192" height="140" rx="16" fill="var(--r1)"/><circle class="ponta p1" cx="94" cy="84" r="15"/><circle class="ponta p2" cx="130" cy="78" r="15"/><g class="setas-r"><path d="M170 62v-16M163 53l7-7 7 7M170 106v16M163 115l7 7 7-7"/></g></svg>`;
const ROT = {
  mover: ['Mova o mouse', 'Deslize um dedo'],
  esq: ['Clique com o botão esquerdo', 'Toque com um dedo'],
  dir: ['Clique com o botão direito', 'Toque com dois dedos'],
  duplo: ['Dois cliques rápidos', 'Dois toques rápidos'],
  segurar: ['Aperte e segure', 'Aperte o canto esquerdo e segure'],
  arrasta: ['Segure, leve e solte', 'Segure o canto esquerdo e deslize outro dedo'],
  roda: ['Gire a rodinha', 'Deslize dois dedos']
};
const NOMES = { Control: 'Ctrl', Shift: 'Shift', c: 'C', v: 'V', x: 'X' };
export class Guia {
  constructor(el, ap) {
    this.el = el;
    this.ap = ap;
    this.pad = ap.aparelho === 'touchpad';
    el.innerHTML = `<div class="guia-r${ap.mao === 'esquerda' ? ' canhota' : ''}${ap.maos ? '' : ' sem-mao'}" style="--pele: ${TONS[ap.tom] || TONS.neutra}">${this.pad ? PAD : RATO.replace('MAO', MAO)}</div><p class="guia-t" aria-live="polite"></p><div class="guia-k"></div>`;
    [this.r, this.t, this.k] = el.children;
    this.r.classList.toggle('pele', ap.tom !== 'neutra');
    this.teclas = [];
    this.ab = new AbortController();
    const o = { signal: this.ab.signal, capture: true, passive: true },
      bt = (e, on) => this.r.classList.toggle(e.button === 2 ? 'ap-dir' : 'ap-esq', on && e.button !== 1);
    window.addEventListener('pointerdown', e => bt(e, true), o);
    // Um botão solto com o outro ainda apertado chega como movimento
    window.addEventListener('mouseup', e => bt(e, false), o);
    window.addEventListener('mousedown', e => bt(e, true), o);
    window.addEventListener('pointercancel', () => this.r.classList.remove('ap-esq', 'ap-dir'), o);
    window.addEventListener(
      'wheel',
      e => {
        this.r.classList.remove('gira', 'sobe');
        void this.r.offsetWidth;
        this.r.classList.add('gira');
        this.r.classList.toggle('sobe', (e.deltaY || e.deltaX) < 0);
      },
      o
    );
    const tc = (e, on) =>
      this.k.querySelectorAll('kbd').forEach(x => {
        if (x.dataset.t === (NOMES[e.key] || NOMES[(e.key || '').toLowerCase()])) x.classList.toggle('desce', on);
      });
    window.addEventListener('keydown', e => tc(e, true), o);
    window.addEventListener('keyup', e => tc(e, false), o);
    window.addEventListener('blur', () => this.r.classList.remove('ap-esq', 'ap-dir'), o);
  }
  // gesto: uma das chaves de ROT; teclas: ['Ctrl', 'C']; txt troca a frase
  pede(gesto, teclas = [], txt) {
    const k = gesto + teclas.join() + (txt || '');
    if (this.ult === k) return;
    this.ult = k;
    this.r.dataset.g = gesto || '';
    this.t.textContent = txt || (ROT[gesto] || ['', ''])[this.pad ? 1 : 0];
    this.k.innerHTML = teclas.map(t => `<kbd data-t="${t}">${t}</kbd>`).join('<i>+</i>');
  }
  tira() {
    this.ab.abort();
  }
}
