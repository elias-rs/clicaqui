import { toca, degrau } from './som.js';

// A área de treino. Cada atividade recebe uma destas e só usa o que está aqui:
// ouvintes, relógios e quadros param sozinhos quando a lição termina ou pausa.
export class Mesa {
  constructor(el, { ap, doce, guia, avisa, fim, conta }) {
    Object.assign(this, { el, ap, doce, guia, avisa, conta, aoFim: fim });
    this.ab = new AbortController();
    this.relogios = new Set();
    this.feitos = 0;
    this.erros = 0;
    this.total = 1;
    this.seguidos = 0;
    this.escala = (ap.grande ? 1.35 : 1) * (doce ? 1.05 : 1);
    this.duplo = ap.calmo ? 1000 : 550;
    this.leve = ap.visual === 'leve' || matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.rastro = [];
    this.pontos = [];
    this.parada = false;
    this.ouve(el, 'pointermove', e => {
      const p = this.ponto(e);
      if (this.rastro.length < 6000) this.rastro.push([Math.round(p.x), Math.round(p.y)]);
    });
  }
  get W() {
    return this.el.clientWidth;
  }
  get H() {
    return this.el.clientHeight;
  }
  tam(v) {
    return Math.round(Math.min(v * this.escala, this.H * 0.3, this.W * 0.24));
  }
  ponto(e) {
    const r = this.el.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  ouve(alvo, ev, f, op) {
    alvo.addEventListener(
      ev,
      e => {
        if (!this.acabou && !this.parada) f(e);
      },
      { signal: this.ab.signal, ...op }
    );
  }
  tempo(f, ms) {
    // Parada, espera: a conta só termina com a mesa andando
    const t = setTimeout(() => {
      this.relogios.delete(t);
      if (this.acabou) return;
      this.parada ? this.tempo(f, 200) : f();
    }, ms);
    this.relogios.add(t);
    return t;
  }
  quadro(f) {
    let antes = performance.now();
    const anda = t => {
      if (this.acabou) return;
      const dt = Math.min(0.05, (t - antes) / 1000);
      antes = t;
      if (!this.parada) f(dt, t / 1000);
      requestAnimationFrame(anda);
    };
    requestAnimationFrame(anda);
  }
  poe(cls, html = '', pai = this.el, tag = 'div') {
    const e = document.createElement(tag);
    e.className = cls;
    e.innerHTML = html;
    pai.appendChild(e);
    return e;
  }
  limpa() {
    this.el.querySelectorAll(':scope > :not(.faisca):not(.risca)').forEach(e => e.remove());
  }
  // Um lugar livre, longe dos outros e das bordas
  lugar(t, outros = [], longe = 1.15, tenta = 90) {
    const m = t / 2 + 12;
    let melhor = null;
    for (let i = 0; i < tenta; i++) {
      const p = { x: m + Math.random() * Math.max(1, this.W - 2 * m), y: m + Math.random() * Math.max(1, this.H - 2 * m) };
      p.d = Math.min(9999, ...outros.map(o => Math.hypot(o.x - p.x, o.y - p.y)));
      if (p.d >= t * longe) return p;
      if (!melhor || p.d > melhor.d) melhor = p;
    }
    return melhor;
  }
  meta(n) {
    this.total = n;
    this.conta(this);
  }
  comeca() {
    if (!this.ini) this.ini = Date.now();
  }
  faisca(x, y, cor) {
    if (this.leve) return;
    const f = this.poe('faisca', Array.from({ length: 9 }, (_, i) => `<i style="--g: ${i * 40}deg; --c: ${cor || ['#F5BF2B', '#EE5D80', '#35B071', '#3493EC'][i % 4]}"></i>`).join(''));
    f.style.left = x + 'px';
    f.style.top = y + 'px';
    setTimeout(() => f.remove(), 650);
  }
  acerto(x, y, { som = 'toque' } = {}) {
    if (this.acabou) return;
    this.comeca();
    this.feitos++;
    this.seguidos++;
    if (x != null) {
      this.pontos.push([x, y, 1, this.rastro.length]);
      this.faisca(x, y);
    }
    toca(som, { tom: degrau(this.seguidos % 8) });
    this.avisa('', 'bom');
    this.conta(this);
    if (this.feitos >= this.total) this.termina();
  }
  erro(txt, x, y) {
    if (this.acabou) return;
    this.comeca();
    this.erros++;
    this.seguidos = 0;
    if (x != null) this.pontos.push([x, y, 0, this.rastro.length]);
    toca('erro');
    this.avisa(txt || '', 'ruim');
    this.conta(this);
  }
  get precisao() {
    const t = this.feitos + this.erros;
    return t ? Math.round((this.feitos / t) * 100) : 100;
  }
  termina(perdeu) {
    if (this.acabou) return;
    this.perdeu = !!perdeu;
    this.ms = Date.now() - (this.ini || Date.now());
    this.acabou = true;
    setTimeout(() => this.aoFim(this), perdeu ? 500 : 750);
  }
  tira() {
    this.acabou = true;
    this.ab.abort();
    this.relogios.forEach(clearTimeout);
    this.el.textContent = '';
  }
}
export const mistura = a => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const um = a => a[Math.floor(Math.random() * a.length)];
export const entre = (v, a, b) => Math.max(a, Math.min(b, v));
