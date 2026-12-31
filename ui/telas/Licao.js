import { sessao, perfil, conclui, concluiMira } from '../nucleo/loja.js';
import { LISTA, GRUPOS, POR } from '../dados/licoes.js';
import * as ATIVIDADES from '../nucleo/atividades.js';
import * as MINIGAMES from '../nucleo/jogos.js';
import { Mesa } from '../nucleo/mesa.js';
import { Guia } from '../nucleo/guia.js';
import { Bicho } from '../nucleo/elenco.js';
import { toca } from '../nucleo/som.js';
import { tocaMusica, paraMusica } from '../nucleo/musica.js';
import { Comum } from '../nucleo/comum.js';
import { abreLicao } from './Trilha.js';

const FAIXA = { vagalumes: 'vagalumes', bolhas: 'baloes', cesta: 'vitaminas', elevador: 'torre', detetive: 'esconde', voo: 'fotos' };
const mmss = ms => Math.floor(ms / 60000) + ':' + String(Math.floor(ms / 1000) % 60).padStart(2, '0');
export default class Licao extends Comum {
  constructor(p) {
    super(p);
    let o = { modo: perfil.modo || 'basico', n: 1 };
    try {
      o = Object.assign(o, JSON.parse(sessao.getItem('clicaqui-licao') || '{}'));
    } catch (e) {}
    this.o = o;
    this.l = o.mira
      ? { nome: 'Mira de um minuto', tipo: 'clicar', p: { sem: true, tam: o.modo === 'infantil' ? 104 : 74, n: 1 }, min: 0 }
      : LISTA[o.modo][o.n - 1];
    this.jogo = !!MINIGAMES[this.l.tipo];
    this.state = { ap: this.lerAp(p), feitos: 0, erros: 0, total: 1, prec: 100, ms: 0, aviso: '', tom: '', vida: 100, fim: null };
    const guarda = k => el => {
      this[k] = el;
    };
    this.refs = { tabua: guarda('elT'), guia: guarda('elG'), mascote: guarda('elM') };
    this.mapa = el => el && this.desenhaMapa(el);
  }
  doce() {
    return this.o.modo === 'infantil';
  }
  cor() {
    return this.o.mira ? 'n1' : 'n' + (Math.floor((this.o.n - 1) / POR[this.o.modo]) % 3);
  }
  componentDidMount() {
    this.ligaTeclas();
    this.comeca();
    this.muda = () => {
      clearTimeout(this.tm);
      this.tm = setTimeout(() => this.A && !this.A.acabou && !this.A.feitos && this.comeca(), 250);
    };
    window.addEventListener('resize', this.muda);
    this.rel = setInterval(() => this.anda(), 250);
  }
  componentWillUnmount() {
    this.desligaTeclas();
    window.removeEventListener('resize', this.muda);
    clearInterval(this.rel);
    clearTimeout(this.tm);
    cancelAnimationFrame(this.raf);
    paraMusica();
    if (this.A) this.A.tira();
    if (this.G) this.G.tira();
  }
  comeca() {
    if (this.A) this.A.tira();
    if (this.G) this.G.tira();
    this.setState({ feitos: 0, erros: 0, prec: 100, ms: 0, aviso: '', tom: '', vida: 100, fim: null });
    this.elT.className = 'tabua cartao' + (this.jogo ? ' jogo-t' : '');
    this.G = new Guia(this.elG, this.state.ap);
    const A = (this.A = new Mesa(this.elT, {
      ap: this.state.ap,
      doce: this.doce(),
      guia: this.G,
      avisa: (aviso, tom) => {
        // Um acerto só apaga a bronca; o pedido continua escrito
        if (!aviso) return this.state.tom === 'ruim' && this.pedido ? this.setState({ aviso: this.pedido, tom: '' }) : 0;
        clearTimeout(this.ta);
        if (!tom) this.pedido = aviso;
        else this.ta = setTimeout(() => this.setState({ aviso: this.pedido || '', tom: '' }), 2600);
        this.setState({ aviso, tom: tom || '' });
        if (this.B) this.B.sente(tom === 'ruim' ? 'susto' : 'feliz', tom ? 1 : 0.01);
      },
      conta: A => {
        if (this.B && A.feitos > this.state.feitos) {
          this.B.sente('feliz', 0.9);
          this.B.pula(0.7);
        }
        this.setState({ feitos: A.feitos, erros: A.erros, total: A.total, prec: A.precisao, vida: A.vida ?? 100 });
      },
      fim: A => this.termina(A)
    }));
    this.monta();
    (ATIVIDADES[this.l.tipo] || MINIGAMES[this.l.tipo])(A, this.l.p);
    if (this.jogo) tocaMusica(FAIXA[this.l.tipo], Math.min(1, this.o.n / 30));
  }
  // O personagem do mundo, ao lado, reage a cada acerto e a cada erro
  monta() {
    cancelAnimationFrame(this.raf);
    this.elM.innerHTML = '';
    this.B = null;
    if (!this.doce()) return;
    const id = this.o.mira ? 'nico' : GRUPOS.infantil[Math.floor((this.o.n - 1) / POR.infantil)].bicho;
    this.elM.innerHTML = '<svg viewBox="-80 -190 160 205"></svg>';
    this.B = new Bicho(this.elM.firstChild, id, {});
    let t0 = performance.now();
    const anda = t => {
      this.B.desenha(Math.min(0.05, (t - t0) / 1000), this.state.ap.visual === 'leve');
      t0 = t;
      this.raf = requestAnimationFrame(anda);
    };
    this.raf = requestAnimationFrame(anda);
  }
  anda() {
    const A = this.A;
    if (!A || !A.ini || A.acabou || A.parada) return;
    const ms = Date.now() - A.ini;
    this.setState({ ms });
    if (this.o.mira && ms >= 60000) A.termina();
  }
  abreAp() {
    if (this.A) this.A.parada = true;
    super.abreAp();
  }
  retoma(ms) {
    if (!this.A) return;
    if (this.A.ini) this.A.ini += ms;
    this.A.parada = false;
    // Lado da mão, aparelho e cores valem na hora; o tamanho dos alvos, na próxima vez
    const g = this.G;
    this.G = new Guia(this.elG, this.state.ap);
    this.A.guia = this.G;
    g.tira();
    if (!this.A.feitos) setTimeout(() => this.comeca());
    else this.G.pede(g.r.dataset.g || '', [...g.k.querySelectorAll('kbd')].map(k => k.textContent), g.t.textContent);
  }
  termina(A) {
    if (!this.A || A !== this.A) return;
    clearTimeout(this.ta);
    paraMusica(0.8);
    const { modo, n, mira } = this.o,
      prec = A.precisao,
      ok = !A.perdeu && prec >= (this.jogo ? 0 : this.l.min),
      q = this.jogo ? (A.perdeu ? 1 : A.vida >= 90 ? 5 : A.vida >= 60 ? 4 : 3) : prec >= 97 ? 5 : prec >= 90 ? 4 : prec >= 80 ? 3 : prec >= 70 ? 2 : 1,
      est = q >= 5 ? 3 : q >= 3 ? 2 : 1;
    let recorde;
    if (mira) recorde = concluiMira(A.feitos);
    else recorde = conclui(modo, n, { prec, est, ms: A.ms, ok }).recorde;
    const reto = this.direto(A);
    const fim = {
      ok,
      mira,
      recorde,
      q,
      T: mira ? A.feitos + (A.feitos === 1 ? ' alvo' : ' alvos') : ok ? (q >= 5 ? 'Perfeito!' : q >= 4 ? 'Muito bem!' : 'Lição concluída') : 'Quase lá',
      F: mira
        ? recorde
          ? 'É o seu novo recorde.'
          : 'Treine de novo para passar do seu recorde.'
        : A.perdeu
          ? 'A vida acabou. Tente mais uma vez, com calma.'
          : !ok
            ? 'Faltou precisão: a meta é ' + this.l.min + '%. Vá mais devagar, a velocidade vem depois.'
            : recorde
              ? 'Foi a sua vez mais rápida nesta lição.'
              : reto && reto < 60
                ? 'Agora tente levar o cursor em linha reta até o alvo.'
                : 'Mão firme e cursor no lugar certo.',
      medidas: [
        { n: 'Tempo', v: mmss(A.ms), u: '' },
        { n: 'Precisão', v: prec, u: '%' },
        this.jogo ? { n: 'Vida', v: Math.round(A.vida), u: '%' } : reto ? { n: 'Linha reta', v: reto, u: '%' } : { n: 'Erros', v: A.erros, u: '' }
      ],
      pontos: A.feitos * 50 + (ok ? prec * 5 : 0)
    };
    if (!this.doce()) toca(recorde ? 'recorde' : ok ? 'conclui' : 'quase');
    this.setState({ fim });
  }
  // Quanto do caminho foi direto de um acerto ao outro. Só faz sentido em lições de mirar
  direto(A) {
    if (!/apontar|clicar/.test(this.l.tipo) || this.l.p.juntos || this.l.p.anda) return 0;
    const P = A.pontos.filter(p => p[2]);
    if (P.length < 3) return 0;
    let reta = 0,
      andou = 0;
    for (let i = 1; i < P.length; i++) reta += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
    for (let i = P[0][3] + 1; i < P[P.length - 1][3]; i++) andou += Math.hypot(A.rastro[i][0] - A.rastro[i - 1][0], A.rastro[i][1] - A.rastro[i - 1][1]);
    return andou ? Math.min(100, Math.round((reta / Math.max(reta, andou)) * 100)) : 0;
  }
  desenhaMapa(c) {
    const A = this.A,
      W = A.W,
      H = A.H,
      l = Math.min(520, W),
      k = l / W,
      d = window.devicePixelRatio || 1;
    c.width = l * d;
    c.height = H * k * d;
    c.style.aspectRatio = W + ' / ' + H;
    const x = c.getContext('2d'),
      R = A.rastro;
    x.scale(k * d, k * d);
    x.lineCap = x.lineJoin = 'round';
    x.lineWidth = 3 / k;
    x.strokeStyle = getComputedStyle(c).color;
    const pinta = ate => {
      x.clearRect(0, 0, W, H);
      x.globalAlpha = 0.55;
      x.beginPath();
      for (let i = 0; i < ate; i++) i ? x.lineTo(...R[i]) : x.moveTo(...R[i]);
      x.stroke();
      x.globalAlpha = 1;
      A.pontos
        .filter(p => p[3] <= ate)
        .forEach(p => {
          x.fillStyle = p[2] ? '#35b071' : '#e2603a';
          x.beginPath();
          x.arc(p[0], p[1], 7 / k, 0, 7);
          x.fill();
          x.lineWidth = 2 / k;
          x.strokeStyle = '#fff';
          x.stroke();
          x.lineWidth = 3 / k;
          x.strokeStyle = getComputedStyle(c).color;
        });
    };
    if (A.leve || !R.length) return pinta(R.length);
    const t0 = performance.now();
    const anda = t => {
      const f = Math.min(1, (t - t0) / 1400);
      pinta(Math.ceil(R.length * f));
      if (f < 1 && c.isConnected) requestAnimationFrame(anda);
    };
    requestAnimationFrame(anda);
  }
  renderVals() {
    const s = this.state,
      F = s.fim,
      { modo, n, mira } = this.o,
      g = mira ? null : GRUPOS[modo][Math.floor((n - 1) / POR[modo])],
      prox = F && F.ok && !mira && n < LISTA[modo].length,
      doce = this.doce(),
      v = this.valsAp();
    return {
      ...v,
      ...this.refs,
      cls: v.cls + ' em-licao',
      titulo: mira ? this.l.nome : 'Lição ' + n + ': ' + this.l.nome,
      subT: mira ? 'O tempo começa no primeiro clique' : g.nome + (this.l.min && !this.jogo ? ', meta de ' + this.l.min + '% de precisão' : ''),
      temVida: this.jogo,
      vidaC: 'vida' + (s.vida < 35 ? ' pouca' : s.vida < 65 ? ' media' : ''),
      vidaW: s.vida + '%',
      vidaR: 'Vida: ' + Math.round(s.vida) + '%',
      rotT: mira ? 'Faltam' : 'Tempo',
      tempo: mmss(mira ? Math.max(0, 60000 - s.ms) : s.ms),
      rotA: 'Acertos',
      acertos: mira ? s.feitos : s.feitos + ' de ' + s.total,
      prec: s.prec + '%',
      temCano: !mira,
      canoW: Math.min(100, (s.feitos / s.total) * 100) + '%',
      canoR: s.feitos + ' de ' + s.total,
      aviso: s.aviso,
      avisoC: 'pedido ' + s.tom,
      tabuaC: 'tabua cartao' + (this.jogo ? ' jogo-t' : ''),
      fim: !!F,
      fimE: !!F && doce,
      fimB: !!F && !doce,
      mapa: this.mapa,
      leve: s.ap.visual === 'leve',
      estN: F ? F.q : 0,
      pontos: F ? F.pontos : 0,
      fimT: F ? F.T : '',
      fimF: F ? F.F : '',
      recorde: !!F && !!F.recorde,
      medidas: F ? F.medidas : [],
      temProx: !!prox,
      repT: F && !F.ok ? 'Tentar de novo' : 'Repetir',
      repC: 'pilula grande' + (prox ? '' : ' forte'),
      repetir: () => {
        this.setState({ fim: null });
        setTimeout(() => this.comeca());
      },
      proxima: () => abreLicao({ modo, n: n + 1 })
    };
  }
}
