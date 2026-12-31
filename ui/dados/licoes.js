// Trilha do Clicaqui. Cada lição: nome, atividade, medidas da atividade, acerto mínimo (%).
const L = (nome, tipo, p, min = 70) => ({ nome, tipo, p, min });

export const UNIDADES = [
  { nome: 'Mover e apontar', oq: 'O cursor vai aonde a mão vai', cor: 'f5' },
  { nome: 'Botão esquerdo', oq: 'Clique e clique duplo', cor: 'f4' },
  { nome: 'Botão direito e roda', oq: 'Menus, listas compridas e zoom', cor: 'f3' },
  { nome: 'Segurar e soltar', oq: 'Arrastar, laçar e selecionar', cor: 'f2e' },
  { nome: 'Mouse com teclado', oq: 'Ctrl, Shift, copiar e colar', cor: 'f2d' },
  { nome: 'No dia a dia', oq: 'Janelas, arquivos e textos', cor: 'f5' }
];
export const BASICO = [
  // 1. Mover e apontar
  L('Primeiro movimento', 'apontar', { n: 6, tam: 130, tempo: 500 }),
  L('Parar no lugar', 'apontar', { n: 8, tam: 110, tempo: 900 }),
  L('Linha reta', 'caminho', { formas: ['reta', 'reta2', 'reta'], larg: 74 }),
  L('Alvos menores', 'apontar', { n: 10, tam: 72, tempo: 700 }),
  L('Fazer a curva', 'caminho', { formas: ['curva', 'curva2'], larg: 68 }),
  L('De canto a canto', 'apontar', { n: 10, tam: 84, tempo: 500, cantos: true }),
  L('Subir e descer', 'caminho', { formas: ['onda', 'onda2'], larg: 60 }),
  L('Mão firme', 'apontar', { n: 12, tam: 48, tempo: 900 }),
  L('Caminho estreito', 'caminho', { formas: ['degraus', 'onda'], larg: 46 }),
  L('Caracol', 'caminho', { formas: ['caracol'], larg: 44 }),
  // 2. Botão esquerdo
  L('O primeiro clique', 'clicar', { n: 8, tam: 120 }),
  L('Um clique em cada', 'clicar', { n: 12, tam: 92, juntos: 4 }),
  L('Alvos pequenos', 'clicar', { n: 14, tam: 56 }),
  L('Clique duplo', 'clicar', { n: 6, tam: 116, gesto: 'duplo' }),
  L('Abrir pastas', 'clicar', { n: 9, tam: 92, gesto: 'duplo', juntos: 3, cara: 'pasta' }),
  L('Na ordem certa', 'clicar', { n: 10, tam: 74, ordem: true }, 75),
  L('Alvo em movimento', 'clicar', { n: 12, tam: 88, anda: 90 }),
  L('Caixas e botões', 'formulario', { n: 8 }, 75),
  L('Menus do programa', 'cascata', { n: 5 }, 70),
  L('Mira rápida', 'clicar', { n: 20, tam: 58, anda: 70 }, 80),
  // 3. Botão direito e roda
  L('O botão direito', 'clicar', { n: 8, tam: 110, gesto: 'dir' }),
  L('Esquerdo ou direito?', 'clicar', { n: 14, tam: 92, gesto: 'misto' }, 75),
  L('Menu do botão direito', 'menu', { n: 5 }),
  L('Girar a roda', 'medidor', { n: 5, faixa: 22 }),
  L('Descer a lista', 'rolar', { n: 4, itens: 40 }),
  L('Parar na medida', 'medidor', { n: 7, faixa: 11 }),
  L('Achar o nome', 'rolar', { n: 6, itens: 70 }),
  L('Aproximar e afastar', 'zoom', { n: 5, folga: 0.11 }),
  L('Rolar para o lado', 'rolar', { n: 4, itens: 36, lado: true }),
  L('Tudo com a mão direita', 'menu', { n: 9 }, 80),
  // 4. Segurar e soltar
  L('Segurar o botão', 'segurar', { n: 6, faixa: 30 }),
  L('Soltar na hora', 'segurar', { n: 8, faixa: 16 }),
  L('Arrastar e soltar', 'arrastar', { n: 4, tam: 104 }),
  L('Cada um no seu lugar', 'arrastar', { n: 8, tam: 84, sorte: true }),
  L('Botões deslizantes', 'deslizar', { n: 5, folga: 5 }),
  L('Laçar um grupo', 'lacar', { n: 4, linhas: 3, colunas: 5 }),
  L('Ligar os pontos', 'ligar', { formas: ['casa', 'estrela'] }),
  L('Laço certeiro', 'lacar', { n: 6, linhas: 4, colunas: 7 }, 75),
  L('Selecionar um texto', 'texto', { n: 5, modo: 'trecho' }),
  L('Desenho sem soltar', 'ligar', { formas: ['peixe', 'barco', 'coracao'] }, 80),
  // 5. Mouse com teclado
  L('Ctrl e clique', 'escolher', { n: 3, qtd: 3 }),
  L('Shift e clique', 'faixa', { n: 4 }),
  L('Copiar e colar', 'copiar', { n: 3, modo: 'texto' }),
  L('Escolher vários', 'escolher', { n: 4, qtd: 5 }, 75),
  L('Recortar e colar', 'copiar', { n: 4, modo: 'texto', recorta: true }),
  L('Copiar arrastando', 'arrastar', { n: 5, tam: 88, ctrl: true }),
  L('Copiar arquivos', 'copiar', { n: 4, modo: 'arquivo' }),
  L('Grupos com Shift', 'faixa', { n: 6 }, 80),
  L('Mover arquivos', 'copiar', { n: 5, modo: 'arquivo', recorta: true }, 75),
  L('Duas mãos', 'copiar', { n: 6, modo: 'texto' }, 80),
  // 6. No dia a dia
  L('Mover uma janela', 'janela', { faz: ['mover', 'mover', 'mover'] }),
  L('Mudar o tamanho', 'janela', { faz: ['tamanho', 'mover', 'tamanho', 'tamanho'] }),
  L('Os três botões', 'janela', { faz: ['maximizar', 'restaurar', 'minimizar', 'fechar', 'maximizar', 'fechar'] }),
  L('Palavra e parágrafo', 'texto', { n: 6, modo: 'cliques' }),
  L('Mesa em ordem', 'mesa', { faz: ['lixo', 'pasta', 'lixo', 'abrir', 'pasta'] }),
  L('Pasta nova', 'mesa', { faz: ['nova', 'pasta', 'pasta', 'abrir', 'lixo'] }),
  L('Preencher um cadastro', 'formulario', { n: 14 }, 80),
  L('Arrumar as janelas', 'janela', { faz: ['mover', 'tamanho', 'maximizar', 'restaurar', 'mover', 'tamanho', 'fechar'] }, 80),
  L('Organizar os arquivos', 'mesa', { faz: ['varios', 'nova', 'pasta', 'abrir', 'lixo', 'varios', 'lixo'] }, 80),
  L('Grande desafio', 'mesa', { faz: ['nova', 'varios', 'pasta', 'lixo', 'abrir', 'varios', 'nova', 'pasta', 'lixo', 'lixo'] }, 85)
];

export const MUNDOS = [
  { nome: 'Quintal', oq: 'O cursor passeia', cor: 'f5', bicho: 'nico' },
  { nome: 'Lagoa', oq: 'O dedo que clica', cor: 'f4', bicho: 'jaca' },
  { nome: 'Pomar', oq: 'Segurar e soltar', cor: 'f3', bicho: 'pitanga' },
  { nome: 'Prédio dos bichos', oq: 'A rodinha gira', cor: 'f2e', bicho: 'olivia' },
  { nome: 'Floresta', oq: 'O botão direito', cor: 'f2d', bicho: 'guara' },
  { nome: 'Céu', oq: 'Tudo junto, com o teclado', cor: 'f5', bicho: 'tuca' }
];
export const INFANTIL = [
  L('Toque na estrela', 'apontar', { n: 5, tam: 150, tempo: 350 }, 50),
  L('Caminho da formiga', 'caminho', { formas: ['reta', 'curva'], larg: 92 }, 50),
  L('Flores do quintal', 'apontar', { n: 7, tam: 120, tempo: 500, cara: 'flor' }, 50),
  L('Trilha do caracol', 'caminho', { formas: ['onda', 'curva2'], larg: 80 }, 50),
  L('Vaga-lumes', 'vagalumes', {}, 50),
  L('Acorde o peixe', 'clicar', { n: 6, tam: 140, cara: 'peixe' }, 50),
  L('Cardume', 'clicar', { n: 10, tam: 110, juntos: 4, cara: 'peixe' }, 60),
  L('Peixe fujão', 'clicar', { n: 8, tam: 116, anda: 60, cara: 'peixe' }, 50),
  L('Clique, clique!', 'clicar', { n: 6, tam: 130, gesto: 'duplo', cara: 'presente' }, 50),
  L('Bolhas', 'bolhas', {}, 50),
  L('Encha o balão', 'segurar', { n: 5, faixa: 40, cara: 'balao' }, 50),
  L('Frutas na sombra', 'arrastar', { n: 4, tam: 116, frutas: true }, 60),
  L('Ligue as estrelas', 'ligar', { formas: ['casa'] }, 60),
  L('Mais frutas', 'arrastar', { n: 6, tam: 100, frutas: true, sorte: true }, 60),
  L('Cesta de frutas', 'cesta', {}, 50),
  L('Sobe e desce', 'medidor', { n: 4, faixa: 30 }, 50),
  L('Quem mora aqui?', 'rolar', { n: 3, itens: 18, bichos: true }, 60),
  L('Cresce e encolhe', 'zoom', { n: 4, folga: 0.17 }, 50),
  L('Vizinhos', 'rolar', { n: 5, itens: 26, bichos: true }, 60),
  L('Elevador', 'elevador', {}, 50),
  L('O outro botão', 'clicar', { n: 6, tam: 130, gesto: 'dir', cara: 'flor' }, 50),
  L('Qual botão?', 'clicar', { n: 10, tam: 116, gesto: 'misto' }, 60),
  L('Presentes na mata', 'clicar', { n: 8, tam: 104, gesto: 'duplo', juntos: 2, cara: 'presente' }, 60),
  L('Desenhe o peixe', 'ligar', { formas: ['peixe', 'coracao'] }, 60),
  L('Detetive', 'detetive', {}, 50),
  L('Junte as estrelas', 'lacar', { n: 3, linhas: 3, colunas: 4 }, 60),
  L('A tecla Ctrl ajuda', 'escolher', { n: 3, qtd: 3 }, 60),
  L('Frutas em dobro', 'arrastar', { n: 4, tam: 104, frutas: true, ctrl: true }, 60),
  L('Constelações', 'ligar', { formas: ['estrela', 'barco'] }, 65),
  L('Voo de balão', 'voo', {}, 50)
];
export const JOGOS = [
  { id: 'vagalumes', nome: 'Vaga-lumes', txt: 'Mova a rede, sem clicar', n: 5 },
  { id: 'bolhas', nome: 'Bolhas', txt: 'Clique antes que fujam', n: 10 },
  { id: 'cesta', nome: 'Cesta de frutas', txt: 'Arraste para a cesta certa', n: 15 },
  { id: 'elevador', nome: 'Elevador', txt: 'Gire a rodinha', n: 20 },
  { id: 'detetive', nome: 'Detetive', txt: 'Botão direito espia, esquerdo pega', n: 25 },
  { id: 'voo', nome: 'Voo de balão', txt: 'Segure para subir', n: 30 }
];
export const POR = { basico: 10, infantil: 5 };
export const LISTA = { basico: BASICO, infantil: INFANTIL };
export const GRUPOS = { basico: UNIDADES, infantil: MUNDOS };
