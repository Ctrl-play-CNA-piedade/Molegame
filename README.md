# Mole Game

Um jogo simples de acertar a toupeira, feito com HTML, CSS e JavaScript puro. O objetivo é clicar na toupeira que aparece nas tocas e marcar o maior número de pontos antes que o tempo acabe.

## Funcionalidades
- Tabuleiro com nove tocas em uma grade 3 x 3.
- Uma toupeira aparece em uma toca aleatória e muda de posição a cada 900 ms.
- Cada clique na toca que contém a toupeira soma um ponto. Cliques em tocas vazias não alteram a pontuação.
- Partida com duração de 30 segundos, com pontuação e tempo restantes exibidos na tela.
- Botão de início desativado durante a partida para evitar iniciar jogos duplicados.
- Ao terminar o tempo, a toupeira desaparece e o botão permite jogar novamente.
- Layout responsivo, com tabuleiro ajustado para telas estreitas.
- Cada toca é um botão com rótulo acessível para leitores de tela.

## Como executar

Não é necessário instalar dependências, compilar o projeto ou iniciar um servidor.


1. Baixe ou clone este repositório.
2. Mantenha `index.html`, `style.css` e `script.js` na mesma pasta.
3. Abra `index.html` em um navegador moderno.
4. Clique em **Start Game** para começar.

Opcionalmente, você pode iniciar um servidor local a partir da pasta do projeto:
```bash
python -m http.server 8000
```

Depois, abra <http://localhost:8000> no navegador.

## Arquivos do projeto
- `index.html`: estrutura da página e tabuleiro.
- `style.css`: estilos e layout responsivo.
- `script.js`: lógica da partida, temporizador, pontuação e aparição da toupeira.

## Requisito de internet

A imagem da toupeira é carregada de um endereço externo. É necessária uma conexão com a internet para exibi-la.
