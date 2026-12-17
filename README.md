# Atendimento Digital

Simulador de atendimento ao cliente em HTML, CSS e JavaScript. Em cada situação, você escolhe entre duas respostas, lê a justificativa e acompanha o placar.

As três situações simulam dúvidas comuns de quem usa um aplicativo bancário.

- **Comprovantes** — Como descobrir qual operação o cliente quer localizar?
- **Acessibilidade** — Como orientar uma pessoa que não consegue ler o saldo?
- **Pagamentos** — O que conferir quando a tela trava durante a confirmação?

![Primeira situação do simulador](demo.png)

## Como usar

[Baixe o projeto em ZIP](https://github.com/Lushen16/atendimento-digital/archive/refs/heads/main.zip), extraia a pasta e abra `index.html` no navegador. Use o mouse ou as teclas `Tab` e `Enter`. Depois do download, o simulador funciona offline e sem cadastro.

## Como funciona

O arquivo `app.js` separa o conteúdo dos casos da função que desenha cada etapa. Depois da primeira resposta, as opções ficam bloqueadas para impedir pontuação duplicada. O placar existe apenas na memória da página.

## Teste manual

1. Escolha a segunda opção, a primeira e a segunda, nessa ordem. Confira o placar de 3 em 3.
2. Clique em Recomeçar e selecione a primeira opção. O placar deve mostrar 0 de 1.
3. Confira se a explicação aparece antes de avançar e se o teclado alcança o botão seguinte.

Os casos são fictícios e não representam procedimentos oficiais de nenhuma instituição.
