// Desenhos pequenos usados nas atividades. Todos em uma caixa de 64 por 64.
const s = t => `<svg viewBox="0 0 64 64" aria-hidden="true">${t}</svg>`;
const folha = '<path d="M33 15c2-8 9-11 15-10-1 7-7 11-15 10z" fill="#4DAF72"/>';
const luz = '<ellipse cx="23" cy="29" rx="5" ry="7" fill="#fff" opacity=".45" transform="rotate(24 23 29)"/>';
const cabo = '<path d="M32 18c0-5 1-8 4-11" fill="none" stroke="#7A5636" stroke-width="3" stroke-linecap="round"/>';
export const FRUTAS = {
  maca: s(cabo + folha + '<path d="M32 19c-5-4-21-4-21 14 0 13 9 25 16 25 3 0 3-1 5-1s2 1 5 1c7 0 16-12 16-25 0-18-16-18-21-14z" fill="#EF6371"/>' + luz),
  laranja: s(folha + '<circle cx="32" cy="37" r="22" fill="#F9A33E"/><circle cx="32" cy="17" r="2.5" fill="#4DAF72"/>' + luz),
  uva: s(cabo + folha + [[22, 27], [33, 25], [43, 28], [27, 37], [38, 37], [32, 47]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="8.500" fill="#9A74D8"/><circle cx="${p[0] - 2.5}" cy="${p[1] - 3}" r="2" fill="#fff" opacity=".5"/>`).join('')),
  banana: s('<path d="M13 17c2 24 17 37 39 33 3-1 3-5 0-6C38 43 27 33 23 15c-1-4-10-3-10 2z" fill="#FFD44F"/><path d="M13 17c-1-5 1-8 4-9l4 1 2 6" fill="#8D6A3B"/><path d="M19 22c4 14 13 23 27 26" fill="none" stroke="#E5AE1E" stroke-width="2.500" stroke-linecap="round"/>'),
  morango: s('<path d="M32 58C20 52 10 39 12 28c2-8 12-10 20-7 8-3 18-1 20 7 2 11-8 24-20 30z" fill="#F0566B"/><path d="M32 23c-7 3-13 0-15-4 5-2 9-2 12 0l3-8 3 8c3-2 7-2 12 0-2 4-8 7-15 4z" fill="#4DAF72"/><g fill="#FFE59A"><circle cx="24" cy="34" r="1.700"/><circle cx="33" cy="32" r="1.700"/><circle cx="41" cy="35" r="1.700"/><circle cx="28" cy="43" r="1.700"/><circle cx="37" cy="44" r="1.700"/></g>'),
  pera: s(cabo + folha + '<path d="M32 17c-8 0-9 7-10 13-1 5-9 8-9 17 0 8 8 12 19 12s19-4 19-12c0-9-8-12-9-17-1-6-2-13-10-13z" fill="#B9D35B"/>' + luz)
};
const papel = (f, dentro) => s(`<path d="M15 6h23l12 12v37a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="#fff" stroke="${f}" stroke-width="2.500"/><path d="M38 6v9a3 3 0 0 0 3 3h9" fill="${f}" fill-opacity=".25" stroke="${f}" stroke-width="2.500" stroke-linejoin="round"/>${dentro}`);
export const COISAS = {
  pasta: s('<path d="M7 16a5 5 0 0 1 5-5h13l6 6h21a5 5 0 0 1 5 5v5H7z" fill="#E9A92B"/><rect x="7" y="21" width="50" height="33" rx="5" fill="#FFCB55"/><path d="M7 26a5 5 0 0 1 5-5h40a5 5 0 0 1 5 5" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>'),
  texto: papel('#4C8FD8', '<path d="M19 29h22M19 37h22M19 45h14" stroke="#4C8FD8" stroke-width="3" stroke-linecap="round"/>'),
  foto: papel('#3FA873', '<circle cx="24" cy="29" r="4" fill="#F5BF2B"/><path d="M16 51l10-14 7 8 5-6 8 12z" fill="#3FA873"/>'),
  musica: papel('#8A6BDB', '<path d="M26 48V30l13-3v17" fill="none" stroke="#8A6BDB" stroke-width="3"/><circle cx="23" cy="48" r="4" fill="#8A6BDB"/><circle cx="36" cy="45" r="4" fill="#8A6BDB"/>'),
  planilha: papel('#2F9C8B', '<path d="M18 28h26v21H18zM18 35h26M18 42h26M27 28v21M36 28v21" fill="none" stroke="#2F9C8B" stroke-width="2.200"/>'),
  lixeira: s('<path d="M14 18h36l-3 36a5 5 0 0 1-5 5H22a5 5 0 0 1-5-5z" fill="#9FB3C2"/><rect x="10" y="11" width="44" height="8" rx="4" fill="#7E95A6"/><path d="M26 11V8a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3" fill="none" stroke="#7E95A6" stroke-width="3.500"/><path d="M26 27l1.500 23M32 27v23M38 27l-1.500 23" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/>'),
  estrela: s('<path d="M32 5l8.200 17 18.800 2.500-13.700 13 3.400 18.600L32 47l-16.700 9.100 3.400-18.600L5 24.500 23.800 22z" fill="#FFC93C" stroke="#E0A012" stroke-width="2" stroke-linejoin="round"/><path d="M32 11l5.500 13" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>'),
  flor: s('<g fill="#F58FB0"><circle cx="32" cy="16" r="11"/><circle cx="48" cy="28" r="11"/><circle cx="42" cy="46" r="11"/><circle cx="22" cy="46" r="11"/><circle cx="16" cy="28" r="11"/></g><circle cx="32" cy="33" r="10" fill="#FFD05A"/><circle cx="29" cy="30" r="3" fill="#fff" opacity=".6"/>'),
  peixe: s('<path d="M44 32l15-12v24z" fill="#F08B3E"/><ellipse cx="28" cy="32" rx="23" ry="15" fill="#FBA74F"/><path d="M26 18c-3 8-3 20 0 28M37 20c-3 7-3 17 0 24" stroke="#fff" stroke-width="4" fill="none" opacity=".85"/><circle cx="15" cy="28" r="3.200" fill="#2B2230"/><path d="M8 36q4 3 8 1" stroke="#B85B1C" stroke-width="2" fill="none" stroke-linecap="round"/>'),
  presente: s('<rect x="9" y="26" width="46" height="32" rx="5" fill="#7C9CF0"/><rect x="6" y="18" width="52" height="12" rx="4" fill="#9DB6F7"/><rect x="27" y="18" width="10" height="40" fill="#FFD05A"/><path d="M32 18c-12 0-15-12-7-12 5 0 7 7 7 12zm0 0c12 0 15-12 7-12-5 0-7 7-7 12z" fill="none" stroke="#F0AE22" stroke-width="4"/>'),
  alvo: s('<circle cx="32" cy="32" r="29" fill="var(--t1)"/><circle cx="32" cy="32" r="20" fill="#fff" fill-opacity=".85"/><circle cx="32" cy="32" r="11" fill="var(--t1)"/><circle cx="32" cy="32" r="3.500" fill="#fff"/>'),
  coracao: s('<path d="M32 57C8 41 6 28 9 19c4-11 18-11 23 0 5-11 19-11 23 0 3 9 1 22-23 38z" fill="#F46F86"/>')
};
export const FORMAS = {
  circulo: s('<circle cx="32" cy="32" r="27"/>'),
  quadrado: s('<rect x="7" y="7" width="50" height="50" rx="9"/>'),
  triangulo: s('<path d="M32 7l28 48H4z" stroke-linejoin="round"/>'),
  losango: s('<path d="M32 4l26 28-26 28L6 32z" stroke-linejoin="round"/>'),
  estrela: s('<path d="M32 5l8.200 17 18.800 2.500-13.700 13 3.400 18.600L32 47l-16.700 9.100 3.400-18.600L5 24.500 23.800 22z" stroke-linejoin="round"/>'),
  cruz: s('<path d="M23 6h18v17h17v18H41v17H23V41H6V23h17z" stroke-linejoin="round"/>')
};
export const CORES = ['#ee5d80', '#f0ac22', '#35b071', '#3493ec', '#8567e6'];

// Contornos para ligar os pontos, em uma caixa de 100 por 100
export const TRACOS = {
  casa: [[20, 88], [20, 46], [50, 14], [80, 46], [80, 88], [20, 88]],
  estrela: [[50, 8], [61, 38], [93, 38], [67, 58], [77, 90], [50, 70], [23, 90], [33, 58], [7, 38], [39, 38], [50, 8]],
  peixe: [[8, 50], [30, 26], [56, 28], [72, 40], [92, 18], [92, 82], [72, 60], [56, 72], [30, 74], [8, 50]],
  barco: [[12, 66], [48, 66], [48, 12], [82, 58], [48, 58], [48, 66], [90, 66], [76, 88], [26, 88], [12, 66]],
  coracao: [[50, 88], [22, 62], [8, 38], [18, 16], [38, 14], [50, 30], [62, 14], [82, 16], [92, 38], [78, 62], [50, 88]]
};
// Caminhos para percorrer sem sair da faixa, em proporção da tela
export const CAMINHOS = {
  reta: 'M8 50 L92 50',
  reta2: 'M12 82 L88 18',
  curva: 'M8 78 C30 -6 70 -6 92 78',
  curva2: 'M8 24 C24 110 70 104 92 24',
  onda: 'M7 50 C19 0 31 0 38 50 S57 100 64 50 S84 0 93 50',
  onda2: 'M7 22 C40 10 44 50 24 56 S20 92 52 84 S66 24 92 30',
  degraus: 'M7 84 L28 84 L28 60 L49 60 L49 38 L71 38 L71 16 L93 16',
  caracol: 'M8 88 C20 98 92 100 92 52 C92 4 20 2 20 46 C20 82 74 80 74 52 C74 28 40 30 42 50'
};
