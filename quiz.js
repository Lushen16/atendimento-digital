// Regras do simulador, sem depender da página. Roda no navegador (window.Quiz) e no Node (testes).
(function (root) {
  'use strict';

  // Fisher-Yates sobre uma cópia. `random` pode ser trocado nos testes para resultados previsíveis.
  function shuffle(list, random = Math.random) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Devolve a lista de problemas encontrados nos casos. Lista vazia = conteúdo válido.
  function validateCases(cases) {
    const problems = [];
    if (!Array.isArray(cases) || cases.length === 0) return ['A lista de casos está vazia.'];
    cases.forEach((item, i) => {
      const where = 'Caso ' + (i + 1);
      for (const field of ['topic', 'question', 'answer', 'reason']) {
        if (typeof item[field] !== 'string' || !item[field].trim()) problems.push(where + ': falta "' + field + '".');
      }
      if (!Array.isArray(item.distractors) || item.distractors.length < 2) {
        problems.push(where + ': precisa de pelo menos duas respostas alternativas.');
        return;
      }
      const options = [item.answer, ...item.distractors].map((text) => String(text).trim().toLowerCase());
      if (new Set(options).size !== options.length) problems.push(where + ': há opções repetidas.');
      if (item.distractors.some((text) => typeof text !== 'string' || !text.trim())) problems.push(where + ': há alternativa vazia.');
    });
    return problems;
  }

  // Uma partida: casos e opções embaralhados, uma resposta por caso, placar e revisão dos erros.
  function createQuiz(cases, random = Math.random) {
    const problems = validateCases(cases);
    if (problems.length) throw new Error(problems.join(' '));

    const rounds = shuffle(cases, random).map((item) => {
      const options = shuffle([item.answer, ...item.distractors], random);
      return {
        topic: item.topic,
        question: item.question,
        reason: item.reason,
        options,
        correctIndex: options.indexOf(item.answer)
      };
    });
    const answers = [];
    let index = 0;

    return {
      get total() { return rounds.length; },
      get index() { return index; },
      get current() { return rounds[index]; },
      get answered() { return answers.length > index; },
      get finished() { return index >= rounds.length; },
      get score() { return answers.filter((a) => a.correct).length; },

      answer(choice) {
        if (index >= rounds.length) throw new Error('A partida já terminou.');
        if (answers.length > index) throw new Error('Esta situação já foi respondida.');
        const round = rounds[index];
        if (!Number.isInteger(choice) || choice < 0 || choice >= round.options.length) throw new Error('Opção inválida.');
        const result = { choice, correct: choice === round.correctIndex, correctIndex: round.correctIndex };
        answers.push(result);
        return result;
      },

      next() {
        if (answers.length <= index) throw new Error('Responda antes de avançar.');
        index++;
        return !this.finished;
      },

      // Situações erradas, com a resposta escolhida e a recomendada, para a tela final.
      mistakes() {
        return answers.flatMap((a, i) => (a.correct ? [] : [{
          topic: rounds[i].topic,
          question: rounds[i].question,
          chosen: rounds[i].options[a.choice],
          recommended: rounds[i].options[rounds[i].correctIndex],
          reason: rounds[i].reason
        }]));
      }
    };
  }

  const api = { shuffle, validateCases, createQuiz };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Quiz = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
