// JavaScript, app.js, navegador moderno, simulação de atendimento
const cases = [
  {
    question: '“Preciso do comprovante de ontem. Onde eu clico?”',
    options: ['Listar todos os menus disponíveis no aplicativo.',
      'Perguntar qual operação fez e orientar uma etapa por vez.'],
    correct: 1,
    reason: 'O caminho pode variar conforme a operação. Primeiro entenda o que a pessoa precisa localizar. Depois confirme se ela encontrou o comprovante.'
  },
  {
    question: '“Troquei o tamanho das letras e agora não consigo ler o saldo.”',
    options: ['Perguntar se prefere instruções por voz ou texto e identificar o aparelho.',
      'Ler o valor em voz alta no meio da fila.'],
    correct: 0,
    reason: 'A preferência da pessoa e o modelo do aparelho ajudam a orientar o ajuste de leitura com privacidade.'
  },
  {
    question: '“A tela parou quando confirmei o pagamento. Devo tentar de novo?”',
    options: ['Pedir que repita a operação imediatamente.',
      'Orientar a consulta do status e encaminhar ao suporte oficial se continuar incerto.'],
    correct: 1,
    reason: 'Uma tela travada não informa o resultado da operação. Conferir o registro primeiro ajuda a evitar duplicidade.'
  }
];

const panel = document.querySelector('#case');
const next = document.querySelector('#next');
let index = 0;
let score = 0;

function show_case() {
  next.hidden = true;
  const title = document.createElement('h2');
  const item = cases[index];
  title.textContent = item.question;
  title.tabIndex = -1;
  panel.replaceChildren('Situação ' + (index + 1) + ' de ' + cases.length, title);
  item.options.forEach((option, choice) => {
    const button = document.createElement('button');
    button.textContent = option;
    button.onclick = () => {
      const correct = choice === item.correct;
      if (correct) score++;
      for (const answer of panel.querySelectorAll('button')) answer.disabled = true;
      button.setAttribute('aria-pressed', 'true');
      const feedback = document.createElement('p');
      feedback.textContent = (correct ? 'Boa escolha. ' : 'Revise a resposta. ') + item.reason;
      panel.append(feedback, 'Acertos: ' + score + ' de ' + (index + 1));
      next.textContent = index === cases.length - 1 ? 'Recomeçar' : 'Próxima situação';
      next.hidden = false;
      next.focus();
    };
    panel.append(button);
  });
  title.focus();
}

next.onclick = () => {
  index = (index + 1) % cases.length;
  if (!index) score = 0;
  show_case();
};
show_case();
