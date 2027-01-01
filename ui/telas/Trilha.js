import { sessao, perfil, ate, feita, resultado, resumo, piorLicao, mira, fecha } from '../nucleo/loja.js';
import { LISTA, GRUPOS, POR, JOGOS, ABAS, NOME_MODO } from '../dados/licoes.js';
import { COISAS } from '../nucleo/figuras.js';
import { toca } from '../nucleo/som.js';
import { vai } from '../nucleo/app.js';
import { Comum } from '../nucleo/comum.js';

export const abreLicao = o => {
  sessao.setItem('clicaqui-licao', JSON.stringify(o));
  vai('Licao');
};
export default class Trilha extends Comum {
  constructor(p) {
    super(p);
    this.state = { ap: this.lerAp(p), modo: sessao.getItem('clicaqui-aba') || perfil.modo || 'basico', aviso: '' };
    this.arte = el => {
      if (el)
        el.innerHTML =
          COISAS[this.state.modo === 'infantil' ? 'estrela' : 'alvo'] +
          '<svg class="seta-c" viewBox="0 0 64 64"><path d="M14 6v44l11-10 8 17 8-4-8-16h15z" fill="#fff" stroke="#22304A" stroke-width="4" stroke-linejoin="round"/></svg>';
    };
  }
  doce() {
    return this.state.modo === 'infantil';
  }
  cor() {
    return this.doce() ? 'n0' : this.state.modo === 'jovem' ? 'n2' : 'n1';
  }
  renderVals() {
    const modo = this.state.modo,
      inf = modo === 'infantil',
      L = LISTA[modo],
      G = GRUPOS[modo],
      q = POR[modo],
      f = ate(modo),
      n = Math.min(L.length, f + 1),
      feitas = L.filter((_, i) => feita(modo, i + 1)).length,
      R = resumo(),
      ir = k => abreLicao({ modo, n: k }),
      fraca = piorLicao(modo),
      l = L[n - 1];
    return {
      ...this.valsAp(),
      arte: this.arte,
      inf,
      titulo: perfil.nome ? 'Oi, ' + perfil.nome + '!' : 'Sua trilha',
      subT: feitas + ' de ' + L.length + ' lições concluídas',
      dias: R.dias === 1 ? '1 dia' : R.dias + ' dias',
      estr: R.estrelas === 1 ? '1 estrela' : R.estrelas + ' estrelas',
      modos: ABAS[perfil.modo || 'basico']
        .map(id => [id, NOME_MODO[id]])
        .map(m => ({
          nome: m[1],
          on: modo === m[0],
          pegar: () => {
            sessao.setItem('clicaqui-aba', m[0]);
            this.setState({ modo: m[0], aviso: '' });
            setTimeout(() => this.arte(document.querySelector('.arte-m')));
          }
        })),
      sair: () => fecha(),
      corB: inf ? 'var(--c1)' : modo === 'jovem' ? 'var(--c3)' : 'var(--c2)',
      rot: feitas >= L.length ? 'Trilha completa! Repita a que quiser' : f ? 'Continue de onde parou, lição ' + n : 'Sua primeira lição',
      nome: l.nome,
      sub:
        (inf ? 'Mundo ' : modo === 'jovem' ? 'Desafio ' : 'Etapa ') +
        (Math.floor((n - 1) / q) + 1) +
        ': ' +
        G[Math.floor((n - 1) / q)].nome,
      bot: f ? 'Continuar' : 'Começar',
      ir: () => ir(n),
      extras: [
        {
          nome: 'Mira de um minuto',
          txt: mira() ? 'Seu recorde: ' + mira() + ' alvos' : 'Quantos alvos você acerta em 60 segundos?',
          b: 'var(--c4)',
          d: 'M12 3v3M12 18v3M3 12h3M18 12h3M12 7a5 5 0 1 0 0 10a5 5 0 0 0 0-10z',
          ir: () => abreLicao({ modo, n: 0, mira: true })
        },
        {
          nome: 'Reforço',
          txt: fraca ? 'Repetir ' + L[fraca - 1].nome + ', onde houve mais erros' : 'Aparece depois das primeiras lições',
          b: 'var(--c3)',
          d: 'M20 12a8 8 0 1 1-2.500-5.800M20 4v5h-5',
          ir: () => (fraca ? ir(fraca) : this.setState({ aviso: 'Faça algumas lições primeiro. O reforço escolhe a que teve mais erros.' }))
        },
        {
          nome: 'Só arrastar',
          txt: 'Segurar, levar e soltar, sem pressa',
          b: 'var(--c5)',
          d: 'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3',
          ir: () => ir({ infantil: 14, jovem: 13, basico: 34 }[modo])
        }
      ],
      aviso: this.state.aviso,
      nosC: 'nos' + (q === 5 ? ' cinco' : ''),
      grupos: G.map((g, j) => {
        const N = L.slice(j * q, j * q + q),
          c = N.filter((_, a) => feita(modo, j * q + a + 1)).length;
        return {
          nome: j + 1 + '. ' + g.nome,
          oq: g.oq,
          q: c + ' de ' + q,
          w: (c / q) * 100 + '%',
          nos: N.map((l, a) => {
            const k = j * q + a + 1,
              ok = feita(modo, k),
              // O começo de cada etapa fica aberto, para quem já sabe parte do caminho
              aberta = ok || !a || feita(modo, k - 1),
              r = resultado(modo, k),
              jogo = JOGOS.some(x => x.id === l.tipo);
            return {
              txt: k,
              num: !jogo,
              jogo,
              dica: l.nome,
              rot: 'Lição ' + k + ', ' + l.nome + (ok ? ', concluída' : k === n ? ', próxima' : aberta ? '' : ', fechada'),
              c: 'sessao no e0 ' + g.cor + (ok ? '' : k === n ? ' vez' : aberta ? ' aberta-l' : ' presa'),
              es: ok ? [1, 2, 3].map(e => ({ c: e <= Math.max(1, (r && r.e) || 1) ? 'sim' : '' })) : [],
              pegar: () => {
                if (aberta || k === n) return ir(k);
                toca('erro');
                this.setState({ aviso: 'A lição ' + k + ' abre depois da ' + (k - 1) + '. A primeira de cada linha está sempre aberta.' });
              }
            };
          })
        };
      }),
      jogos: inf ? JOGOS.map(j => ({ ...j, capa: 'capas/' + j.id + '.webp', feito: feita('infantil', j.n), ir: () => ir(j.n) })) : []
    };
  }
}
