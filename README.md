# Atendimento digital

Como orientar alguém que não encontrou um comprovante? Este simulador apresenta três conversas fictícias sobre comprovantes, acessibilidade e pagamentos. Cada escolha recebe uma explicação e atualiza o placar.

![Primeira situação do simulador](demo.png)

## Como usar

Baixe o repositório, mantenha os arquivos juntos e abra `index.html` no navegador. Use o mouse ou Tab e Enter. Não exige instalação, login ou conexão com a internet.

## Como funciona

O arquivo `app.js` separa o conteúdo dos casos da função que desenha cada etapa. Depois da primeira resposta, as opções ficam bloqueadas para impedir pontuação duplicada. O placar existe apenas na memória da página.

## Teste manual

1. Escolha a segunda opção, a primeira e a segunda, nessa ordem. Confira o placar de 3 em 3.
2. Clique em Recomeçar e selecione a primeira opção. O placar deve mostrar 0 de 1.
3. Confira se a explicação aparece antes de avançar e se o teclado alcança o botão seguinte.

Exercício de HTML, CSS e JavaScript. Os casos são fictícios e não representam procedimentos oficiais de nenhuma instituição.
