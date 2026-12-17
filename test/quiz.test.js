const test = require('node:test');
const assert = require('node:assert/strict');
const CASES = require('../cases.js');
const { shuffle, validateCases, createQuiz } = require('../quiz.js');

// Gerador previsível (LCG) para os testes não dependerem da sorte.
function seeded(seed) {
  let s = seed >>> 0;
  return () => (s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32;
}

// Responde certo ou errado conforme a lista e devolve a partida.
function play(quiz, pattern) {
  for (const right of pattern) {
    const { correctIndex, options } = quiz.current;
    quiz.answer(right ? correctIndex : (correctIndex + 1) % options.length);
    quiz.next();
  }
  return quiz;
}

test('os casos publicados são válidos', () => {
  assert.deepEqual(validateCases(CASES), []);
  assert.ok(CASES.length >= 10, 'esperava pelo menos dez situações');
});

test('a resposta certa não se denuncia por ser a opção mais longa', () => {
  const longest = CASES.filter((c) => c.answer.length >= Math.max(...c.distractors.map((d) => d.length))).length;
  assert.ok(longest <= CASES.length / 2, 'a resposta certa é a mais longa em ' + longest + ' de ' + CASES.length + ' casos');
});

test('validateCases aponta conteúdo quebrado', () => {
  assert.equal(validateCases([]).length, 1);
  const broken = [{ topic: 'X', question: 'Q', answer: 'A', distractors: ['A'], reason: '' }];
  const problems = validateCases(broken).join(' ');
  assert.match(problems, /reason/);
  assert.match(problems, /duas respostas/);
  const repeated = [{ topic: 'X', question: 'Q', answer: 'A', distractors: ['B', 'a '], reason: 'R' }];
  assert.match(validateCases(repeated).join(' '), /repetidas/);
});

test('shuffle mantém os itens e não altera a lista original', () => {
  const list = [1, 2, 3, 4, 5];
  const result = shuffle(list, seeded(7));
  assert.deepEqual([...result].sort(), list);
  assert.deepEqual(list, [1, 2, 3, 4, 5]);
});

test('a resposta recomendada muda de posição entre partidas', () => {
  const positions = new Set();
  for (let seed = 1; seed <= 20; seed++) positions.add(createQuiz(CASES, seeded(seed)).current.correctIndex);
  assert.ok(positions.size > 1, 'a resposta certa ficou sempre no mesmo lugar');
});

test('cada rodada aponta para a resposta certa do caso', () => {
  const quiz = createQuiz(CASES, seeded(3));
  while (!quiz.finished) {
    const round = quiz.current;
    const source = CASES.find((c) => c.question === round.question);
    assert.equal(round.options[round.correctIndex], source.answer);
    assert.equal(round.options.length, 1 + source.distractors.length);
    quiz.answer(0);
    quiz.next();
  }
});

test('placar conta só acertos e a partida termina no último caso', () => {
  const pattern = CASES.map((_, i) => i % 3 !== 0);
  const quiz = play(createQuiz(CASES, seeded(11)), pattern);
  assert.equal(quiz.finished, true);
  assert.equal(quiz.score, pattern.filter(Boolean).length);
});

test('não aceita resposta duplicada nem avanço sem resposta', () => {
  const quiz = createQuiz(CASES, seeded(5));
  assert.throws(() => quiz.next(), /Responda/);
  quiz.answer(quiz.current.correctIndex);
  assert.throws(() => quiz.answer(0), /já foi respondida/);
  assert.equal(quiz.score, 1);
  assert.throws(() => createQuiz(CASES).answer(99), /inválida/);
});

test('mistakes lista os erros com a resposta recomendada', () => {
  const quiz = createQuiz(CASES, seeded(9));
  const wrongQuestion = quiz.current.question;
  play(quiz, CASES.map((_, i) => i !== 0));
  const mistakes = quiz.mistakes();
  assert.equal(mistakes.length, 1);
  assert.equal(mistakes[0].question, wrongQuestion);
  const source = CASES.find((c) => c.question === wrongQuestion);
  assert.equal(mistakes[0].recommended, source.answer);
  assert.notEqual(mistakes[0].chosen, source.answer);
});

test('uma partida nova começa zerada', () => {
  play(createQuiz(CASES, seeded(1)), CASES.map(() => true));
  const fresh = createQuiz(CASES, seeded(2));
  assert.equal(fresh.score, 0);
  assert.equal(fresh.index, 0);
  assert.equal(fresh.finished, false);
});
