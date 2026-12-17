# Atendimento Digital

[![Testes](https://github.com/Lushen16/atendimento-digital/actions/workflows/test.yml/badge.svg)](https://github.com/Lushen16/atendimento-digital/actions/workflows/test.yml)

Simulador de atendimento ao cliente em HTML, CSS e JavaScript puro, sem dependências. São dez situações fictícias de um aplicativo bancário. Em cada uma você escolhe entre três respostas, vê qual era a recomendada e por quê, e no fim revisa os erros.

**[Jogar no navegador](https://lushen16.github.io/atendimento-digital/)**

![Situação respondida, com a escolha errada e a resposta recomendada em destaque](demo.png)

## Situações

| Tema | O que treina |
| --- | --- |
| Comprovantes | Entender a operação antes de indicar o caminho |
| Acessibilidade | Ajustar a orientação ao aparelho e à preferência da pessoa |
| Pagamentos | Evitar pagamento duplicado quando a tela trava |
| Segurança | Reconhecer o golpe do falso atendente que pede código |
| Pix | Orientar a contestação sem prometer resultado |
| Cartão | Bloquear primeiro, sem pedir senha |
| Cliente insatisfeito | Validar a frustração e mostrar o próximo passo |
| Primeiro acesso | Guiar no ritmo da pessoa |
| Investimentos | Alertar sobre retorno garantido sem opinar |
| Encerramento | Confirmar a solução antes de encerrar |

## Como funciona

- **Partidas diferentes:** a ordem das situações e das opções é embaralhada a cada partida, então não dá para decorar a posição da resposta.
- **Feedback que ensina:** ao errar, o simulador destaca a resposta recomendada e explica o motivo.
- **Tela final:** mostra o placar e a lista das situações erradas, com a sua resposta, a recomendada e a explicação.
- **Acessível pelo teclado e por leitor de tela:** o foco vai para a pergunta e depois para o botão seguinte, e a explicação é anunciada numa região `role="status"`.

## Estrutura

| Arquivo | Papel |
| --- | --- |
| `cases.js` | Conteúdo das situações. Para criar um caso novo, basta adicionar um bloco aqui. |
| `quiz.js` | Regras da partida (embaralhar, responder, placar, erros), sem depender da página |
| `app.js` | Liga as regras à página |
| `test/quiz.test.js` | Testes automáticos das regras e do conteúdo |

Cada caso tem `topic`, `question`, `answer` (a resposta recomendada), `distractors` (duas ou mais alternativas piores) e `reason`. Os testes recusam casos incompletos ou com opções repetidas. Também falham se a resposta certa for a opção mais longa na maioria dos casos, porque aí daria para acertar só pelo tamanho.

## Rodar e testar

Abra `index.html` no navegador. Funciona offline e sem cadastro.

Os testes usam o executor nativo do Node 18 ou mais novo, sem instalar nada:

```sh
npm test
```

O GitHub Actions roda os mesmos testes a cada push e pull request.

Os casos são fictícios e não representam procedimentos oficiais de nenhuma instituição.

## Licença

[MIT](LICENSE)
