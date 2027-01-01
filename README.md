<img src="icones/clicaqui-128.png" alt="" width="96">

# Clicaqui

Programa livre para aprender a usar o mouse, para **Windows** e **Linux**. Irmão do [Digitaqui](https://github.com/elias-rs/digitaqui).
Feito em Rust, em português, sem anúncios e sem conta na internet.

> Projeto vibecodado: feito com IA. [Saiba mais](#feito-com-ia).

![Lição de arquivos](docs/licao.png)

## O que tem

- **Básico:** 60 lições em 6 etapas: mover e apontar, botão esquerdo, botão direito e roda, segurar e soltar, mouse com teclado e tarefas do dia a dia. A primeira de cada etapa fica sempre aberta.
- **Infantil:** 30 lições em 6 mundos, com personagens e 6 minigames com barra de vida e poções.
- **Jovem:** 30 lições em 6 desafios para o Ensino Médio, com alvos menores, mais ritmo e tarefas de estudo e edição.
- **Mão na tela:** um mouse desenhado mostra o dedo que age e repete ao vivo cada clique, giro da roda e tecla.
- **Mapa do cursor:** no fim da lição, o caminho que a mão fez, com acertos e erros.
- **Mira de um minuto** e **reforço** da lição com mais erros.
- **Ajustes:** mouse ou touchpad, mão direita ou esquerda, alvos maiores, clique duplo sem pressa.
- Quatro visuais, nove paletas ou a sua, tema claro e escuro. **F8** silencia, **F11** ocupa a tela toda.

| Trilha | Minigames | Resultado |
| --- | --- | --- |
| ![Trilha](docs/trilha.png) | ![Minigames](docs/infantil.png) | ![Resultado](docs/resultado.png) |

## Privacidade e segurança

Pensado também para computadores de uso público.

- O perfil pede só um apelido e uma senha. Nada de e-mail, nome completo ou idade.
- O progresso fica no computador, cifrado. Sem a senha ou o código de recuperação, ninguém o lê, nem nós.
- O programa **não usa a internet**. A exceção é o botão “Procurar atualização”, que pergunta ao GitHub qual é a última versão. Se houver uma, ele baixa, confere a soma SHA-256 e troca o programa só depois que alguém aperta “Atualizar agora”. Nada acontece sozinho.
- Quem entra como visitante não deixa nada gravado.

O apelido e o modo do perfil ficam visíveis na tela de entrada, então prefira um apelido que não identifique você. Mais detalhes em [PRIVACIDADE.md](PRIVACIDADE.md) e [SECURITY.md](SECURITY.md).

## Limites desta versão

- Foi testado em um Linux virtual e por um robô que joga as 90 lições. Falta testar em computadores de verdade, com mouses e touchpads diferentes, e com alunos.
- O executável do Windows não tem assinatura digital, e o sistema pode avisar que ele é desconhecido.

## Compilar

Precisa do [Rust](https://rustup.rs). No Debian ou Ubuntu, instale também `libwebkit2gtk-4.1-dev`.

```sh
cargo run --release -p clicaqui
cargo test --workspace
```

| Pasta | O que é |
| --- | --- |
| `crates/nucleo` | Perfis, senhas, cifra, detecção do computador e consulta de versão |
| `crates/programa` | A janela e a conversa entre as telas e o núcleo |
| `ui` | Telas, lições e jogos. Vão dentro do executável |
| `pacotes` | Montagem dos pacotes de Linux e Windows |

Quer ajudar? Veja [CONTRIBUTING.md](CONTRIBUTING.md).

## Feito com IA

**Este projeto foi vibecodado:** o código, os textos e os desenhos foram feitos com inteligência artificial (Claude, da Anthropic), a partir das ideias, das decisões e da direção de [elias-rs](https://github.com/elias-rs). O código passou por testes automáticos, mas não por uma revisão profissional. Se encontrar um erro, abra uma *issue*.

## Licença

[MIT](LICENSE). As fontes Atkinson Hyperlegible Mono, Carlito e Quicksand têm licença OFL, guardada em `ui/fontes`.
