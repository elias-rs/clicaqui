import { loja, sessao, maquina, perfil } from './loja.js';
import { Peca } from './motor.js';
import { ajusta, toca } from './som.js';
import { ajustaMusica, pausaMusica } from './musica.js';

// O que todas as telas têm: aparência, teclado, foco e contas de resultado
export class Comum extends Peca {
  // Cores e letras do Infantil: cada tela pode decidir por conta própria
  doce() {
    return perfil.modo === 'infantil';
  }
  lerAp(p) {
    const a = {
      visual: maquina.fraco ? 'leve' : 'vidro',
      tema: 'auto',
      tom: 'neutra',
      maos: true,
      som: true,
      mao: 'direita',
      aparelho: 'mouse',
      grande: false,
      calmo: false,
      volume: 60,
      musica: true,
      volMusica: 50,
      auto: true,
      fraco: maquina.fraco,
      layout: maquina.layout
    };
    try {
      Object.assign(a, JSON.parse(loja.getItem('clicaqui-aparencia') || '{}'));
    } catch (e) {}
    try {
      this.volta = sessao.getItem('clicaqui-volta') === '1';
      this.veio = Date.now() - Number(sessao.getItem('clicaqui-nav') || 0) < 6000;
    } catch (e) {}
    ['visual', 'tema', 'tom'].forEach(k => {
      if (p && p[k]) a[k] = p[k];
    });
    if (p && p.folha) a.folha = p.folha;
    if (p && p.matiz) {
      a.h = Number(p.matiz);
      a.s = 1;
      if (p.combina) a.a = Number(p.combina);
    }
    return a;
  }
  paleta(a, doce) {
    return '--h: ' + (a.h ?? (doce ? 305 : 238)) + '; --s: ' + (a.s ?? 1) + '; --a: ' + (a.a ?? 143);
  }
  componentDidMount() {
    this.ligaTeclas();
  }
  // Enter aciona o botão principal da tela, para quem prefere o teclado
  ligaTeclas() {
    this.desligaTeclas();
    this.ouve = e => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (e.key === 'Escape' && this.state.apAberta) return this.fechaAp();
      const d = document.activeElement;
      if (e.key !== 'Enter' || this.state.apAberta || (d && d !== document.body)) return;
      const b = document.querySelector('.app .pilula.forte.grande');
      if (b) {
        e.preventDefault();
        b.click();
      }
    };
    window.addEventListener('keydown', this.ouve, true);
  }
  desligaTeclas() {
    if (this.ouve) window.removeEventListener('keydown', this.ouve, true);
    this.ouve = null;
  }
  componentWillUnmount() {
    this.desligaTeclas();
  }
  // A tela de configurações abre por cima: o que estava em andamento fica parado, esperando
  abreAp() {
    this.tAp = Date.now();
    pausaMusica(true);
    this.setState({ apAberta: true });
  }
  fechaAp() {
    if (!this.state.apAberta) return;
    if (this.retoma) this.retoma(Date.now() - this.tAp);
    pausaMusica(false);
    this.setState({ apAberta: false });
  }
  // O relógio da atividade não anda enquanto as configurações estão abertas
  retoma(ms) {
    if (this.state.ini && !this.state.fim) this.setState(s => ({ ini: s.ini + ms }));
  }
  valsAp() {
    const s = this.state,
      a = s.ap;
    ajusta(a, !!this.doce());
    ajustaMusica(a);
    return {
      ap: a,
      ehDoce: !!this.doce(),
      apAberta: !!s.apAberta,
      abrirAp: () => this.abreAp(),
      somRot: a.som ? 'Silenciar' : 'Ligar o som',
      somD: a.som ? 'M15.500 9a4.200 4.200 0 0 1 0 6M18.200 6.300a8 8 0 0 1 0 11.400' : 'M16 9.500l5 5M21 9.500l-5 5',
      trocarSom: () => {
        const ap = Object.assign({}, this.state.ap, { som: !this.state.ap.som });
        this.setState({ ap });
        ajusta(ap);
        ajustaMusica(ap);
        toca('liga');
        try {
          loja.setItem('clicaqui-aparencia', JSON.stringify(ap));
        } catch (e) {}
      },
      fecharAp: () => this.fechaAp(),
      mudarAp: m => {
        const ap = Object.assign({}, this.state.ap, m);
        this.setState({ ap });
        try {
          loja.setItem('clicaqui-aparencia', JSON.stringify(ap));
        } catch (e) {}
      },
      guarda: e => {
        try {
          loja.setItem('clicaqui-aparencia', JSON.stringify(this.state.ap));
          const b = e && e.currentTarget;
          sessao.setItem('clicaqui-nav', Date.now());
          sessao.setItem('clicaqui-volta', b && /^(Voltar|Sair)/.test(b.getAttribute('aria-label') || b.textContent) ? '1' : '0');
        } catch (x) {}
      },
      corS: this.paleta(a, this.doce()),
      cls:
        'app' +
        (this.doce() ? ' doce' : '') +
        (this.volta ? ' volta' : '') +
        ' v-' +
        a.visual +
        ' t-' +
        a.tema +
        ' ' + (this.cor ? this.cor() : 'n1')
    };
  }
}
