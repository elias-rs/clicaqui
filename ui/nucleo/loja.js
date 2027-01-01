import { api } from './ponte.js';
import { LISTA } from '../dados/licoes.js';

// ===== Dados do perfil aberto. Só saem da memória cifrados, pelo núcleo em Rust. O visitante não grava nada =====
const novo = () => ({
  kv: {},
  prog: { basico: {}, infantil: {}, jovem: {} },
  base: { basico: 0, infantil: 0, jovem: 0 },
  dias: [],
  jogos: {},
  mira: 0
});
export const maquina = { fraco: false, layout: '', versao: '', aparencia: null, perfis: [] };
export let perfil = { id: '', nome: '', modo: '', visitante: true };
let D = novo(),
  espera = 0;
const grava = () => {
  if (!perfil.id) return;
  clearTimeout(espera);
  espera = setTimeout(despeja, 500);
};
export const despeja = () => {
  clearTimeout(espera);
  return perfil.id ? api('salvar', { dados: D }).catch(e => console.error(e)) : Promise.resolve();
};
export function abre(p, dados) {
  perfil = { id: p.id || '', nome: p.apelido || '', modo: p.modo || 'basico', visitante: !p.id };
  D = Object.assign(novo(), dados || {});
  // Perfis criados antes da fase Jovem
  D.prog.jovem ||= {};
  D.base.jovem ||= 0;
  memoria.clear();
  if (!D.kv['clicaqui-aparencia'] && maquina.aparencia) D.kv['clicaqui-aparencia'] = JSON.stringify(maquina.aparencia);
}
export async function fecha() {
  clearTimeout(espera);
  const id = perfil.id,
    dados = D;
  perfil = { id: '', nome: '', modo: '', visitante: true };
  D = novo();
  memoria.clear();
  if (id) await api('salvar', { dados }).catch(e => console.error(e));
  await api('sair');
}

// Mesma forma do localStorage, para as telas lerem e gravarem sem saber onde fica
export const loja = {
  getItem: k => D.kv[k] ?? (k === 'clicaqui-aparencia' && !perfil.modo && maquina.aparencia ? JSON.stringify(maquina.aparencia) : null),
  setItem(k, v) {
    D.kv[k] = String(v);
    if (k === 'clicaqui-aparencia' && !perfil.modo) {
      try {
        maquina.aparencia = JSON.parse(v);
      } catch (e) {
        return;
      }
      clearTimeout(this.t);
      this.t = setTimeout(() => api('aparencia', { aparencia: maquina.aparencia }).catch(() => {}), 500);
    }
    grava();
  }
};
const memoria = new Map();
export const sessao = {
  getItem: k => memoria.get(k) ?? null,
  setItem: (k, v) => memoria.set(k, String(v)),
  removeItem: k => memoria.delete(k)
};

// ===== Progresso =====
const dia = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(x => String(x).padStart(2, '0')).join('-');
const total = modo => LISTA[modo].length;
export const feita = (modo, n) => n <= D.base[modo] || !!(D.prog[modo][n] && D.prog[modo][n].ok);
export const ate = modo => {
  let n = 0;
  while (n < total(modo) && feita(modo, n + 1)) n++;
  return n;
};
export const resultado = (modo, n) => D.prog[modo][n];
function treinou() {
  const h = dia(new Date());
  if (D.dias[D.dias.length - 1] !== h) D.dias = D.dias.concat(h).slice(-3000);
}
export function conclui(modo, n, { prec, est, ms, ok }) {
  const v = D.prog[modo][n] || {},
    recorde = ok && v.t > 0 && ms < v.t;
  treinou();
  D.prog[modo][n] = {
    ok: v.ok || ok,
    e: ok ? Math.max(v.e || 0, est) : v.e || 0,
    q: Math.max(v.q || 0, prec),
    u: prec,
    t: ok ? Math.min(v.t || Infinity, ms) : v.t || 0
  };
  grava();
  return { recorde, antes: v };
}
export const mira = () => D.mira || 0;
export function concluiMira(q) {
  const recorde = q > (D.mira || 0);
  D.mira = Math.max(D.mira || 0, q);
  treinou();
  grava();
  return recorde;
}
// A lição passada com mais erros
export const piorLicao = modo => {
  const L = Object.entries(D.prog[modo])
    .filter(x => x[1].ok && x[1].u < 95)
    .sort((a, b) => a[1].u - b[1].u);
  return L.length ? Number(L[0][0]) : 0;
};
export function resumo() {
  let e = 0;
  for (const m in D.prog) for (const n in D.prog[m]) e += D.prog[m][n].e || 0;
  const S = new Set(D.dias),
    d = new Date();
  d.setHours(12, 0, 0, 0);
  if (!S.has(dia(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  for (; S.has(dia(d)); d.setDate(d.getDate() - 1)) n++;
  return { estrelas: e, dias: n };
}
