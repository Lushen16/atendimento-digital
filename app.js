// Liga as regras (quiz.js) e os casos (cases.js) à página.
const LETTERS = 'ABCDEFGH';
const $ = (selector) => document.querySelector(selector);

const el = {
  game: $('#game'),
  progress: $('#progress'),
  topic: $('#topic'),
  question: $('#question'),
  options: $('#options'),
  feedback: $('#feedback'),
  next: $('#next'),
  summary: $('#summary'),
  summaryTitle: $('#summary-title'),
  summaryScore: $('#summary-score'),
  summaryMessage: $('#summary-message'),
  review: $('#review'),
  restart: $('#restart')
};

let quiz;

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function updateProgress() {
  const shown = Math.min(quiz.index + 1, quiz.total);
  el.progress.textContent = 'Situação ' + shown + ' de ' + quiz.total + ' · Acertos: ' + quiz.score;
}

function startGame() {
  quiz = Quiz.createQuiz(CASES);
  el.summary.hidden = true;
  el.game.hidden = false;
  showCase();
}

function showCase() {
  const round = quiz.current;
  el.next.hidden = true;
  el.feedback.replaceChildren();
  el.topic.textContent = round.topic;
  el.question.textContent = round.question;
  el.options.replaceChildren(...round.options.map((text, choice) => {
    const button = make('button', 'option');
    button.type = 'button';
    button.append(make('span', 'letter', LETTERS[choice]), make('span', 'text', text));
    button.addEventListener('click', () => choose(choice));
    return button;
  }));
  updateProgress();
  el.question.focus();
}

function choose(choice) {
  if (quiz.answered) return;
  const result = quiz.answer(choice);
  el.options.querySelectorAll('button').forEach((button, i) => {
    button.disabled = true;
    if (i === result.correctIndex) {
      button.classList.add('recommended');
      button.append(make('span', 'tag', 'Recomendada'));
    }
    if (i === choice) {
      button.classList.add('chosen');
      if (!result.correct) button.classList.add('wrong');
      button.append(make('span', 'tag', 'Sua escolha'));
    }
  });

  const round = quiz.current;
  const parts = [make('p', 'verdict ' + (result.correct ? 'ok' : 'miss'),
    result.correct ? 'Boa escolha.' : 'Não é a melhor opção.')];
  if (!result.correct) parts.push(make('p', null, 'Recomendado: ' + round.options[result.correctIndex]));
  parts.push(make('p', null, round.reason));
  el.feedback.replaceChildren(...parts);

  updateProgress();
  el.next.textContent = quiz.index === quiz.total - 1 ? 'Ver resultado' : 'Próxima situação';
  el.next.hidden = false;
  el.next.focus();
}

function showSummary() {
  const score = quiz.score;
  const total = quiz.total;
  const percent = Math.round((score / total) * 100);
  el.summaryScore.textContent = score + ' de ' + total + ' (' + percent + '%)';
  el.summaryMessage.textContent =
    percent === 100 ? 'Atendimento impecável. Todas as escolhas protegeram o cliente.'
      : percent >= 70 ? 'Bom resultado. Revise abaixo as situações em que outra resposta era melhor.'
        : 'Vale revisar. Leia as explicações abaixo e tente de novo: as opções mudam de ordem.';

  const mistakes = quiz.mistakes();
  if (mistakes.length === 0) {
    el.review.replaceChildren();
  } else {
    const list = make('ol', 'review');
    for (const m of mistakes) {
      const item = make('li');
      item.append(
        make('p', 'topic', m.topic),
        make('p', 'review-question', m.question),
        make('p', 'review-chosen', 'Sua resposta: ' + m.chosen),
        make('p', 'review-recommended', 'Recomendada: ' + m.recommended),
        make('p', null, m.reason)
      );
      list.append(item);
    }
    el.review.replaceChildren(make('h3', null, 'Para revisar'), list);
  }

  el.game.hidden = true;
  el.summary.hidden = false;
  el.summaryTitle.focus();
}

el.next.addEventListener('click', () => {
  if (quiz.next()) showCase();
  else showSummary();
});
el.restart.addEventListener('click', startGame);

startGame();
