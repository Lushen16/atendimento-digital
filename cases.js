// Conteúdo das situações. Para criar um caso novo, copie um bloco e edite os textos.
// answer: a resposta recomendada. distractors: duas ou mais respostas plausíveis, porém piores.
// As opções são embaralhadas a cada partida, então a ordem aqui não importa.
const CASES = [
  {
    topic: 'Comprovantes',
    question: '“Preciso do comprovante de ontem. Onde eu clico?”',
    answer: 'Perguntar qual operação a pessoa fez e guiar uma etapa por vez até ela encontrar.',
    distractors: [
      'Listar de uma vez todos os menus do aplicativo para ela escolher o certo.',
      'Explicar que comprovantes antigos só podem ser pedidos presencialmente na agência.'
    ],
    reason: 'O caminho muda conforme a operação. Primeiro entenda o que a pessoa precisa localizar e, no fim, confirme se ela encontrou o comprovante.'
  },
  {
    topic: 'Acessibilidade',
    question: '“Troquei o tamanho das letras e agora não consigo ler o saldo.”',
    answer: 'Perguntar se prefere ajuda por voz ou texto e qual é o aparelho, para guiar o ajuste.',
    distractors: [
      'Pedir que ela leia o saldo em voz alta, devagar, para você conferir se está tudo certo.',
      'Recomendar que desinstale e instale o aplicativo de novo, para voltar às configurações de fábrica.'
    ],
    reason: 'A preferência da pessoa e o modelo do aparelho definem o melhor caminho para o ajuste de leitura, sem expor dados financeiros.'
  },
  {
    topic: 'Pagamentos',
    question: '“A tela parou quando confirmei o pagamento. Devo tentar de novo?”',
    answer: 'Orientar a conferir o status no extrato antes de repetir e, na dúvida, acionar o suporte oficial.',
    distractors: [
      'Pedir que repita o pagamento imediatamente, para garantir que a conta seja quitada dentro do prazo.',
      'Afirmar que, se a tela travou, o pagamento com certeza não foi concluído.'
    ],
    reason: 'Uma tela travada não informa o resultado da operação. Conferir o registro primeiro evita pagamento em duplicidade.'
  },
  {
    topic: 'Segurança',
    question: '“Me ligaram do banco pedindo o código que chegou por SMS. Posso passar?”',
    answer: 'Orientar a não informar o código, encerrar a ligação e retornar apenas pelo canal oficial.',
    distractors: [
      'Dizer que pode passar se a pessoa que ligou souber o nome completo e o CPF do cliente.',
      'Pedir que o cliente leia o código para você, assim você confirma se a ligação era verdadeira.'
    ],
    reason: 'Senhas e códigos são pessoais e o atendimento não precisa deles. Pedir esse dado por telefone é um sinal clássico de golpe, mesmo quando o golpista já conhece dados do cliente.'
  },
  {
    topic: 'Pix',
    question: '“Fiz um Pix para a chave errada. E agora?”',
    answer: 'Orientar a contestar no canal oficial o quanto antes e guardar o comprovante, sem prometer devolução.',
    distractors: [
      'Garantir que o valor volta automaticamente para a conta em até 24 horas, porque o sistema estorna sozinho.',
      'Sugerir que procure o recebedor nas redes sociais e peça o dinheiro de volta.'
    ],
    reason: 'Prometer prazo ou resultado cria uma expectativa que o atendimento não controla. O caminho é registrar pelo canal oficial e manter a documentação.'
  },
  {
    topic: 'Cartão',
    question: '“Acho que perdi meu cartão no ônibus.”',
    answer: 'Orientar o bloqueio imediato pelo aplicativo ou canal oficial e explicar como pedir a segunda via.',
    distractors: [
      'Sugerir esperar um ou dois dias, porque cartões perdidos costumam ser devolvidos.',
      'Pedir o número completo do cartão e a senha, para você mesmo fazer o bloqueio no sistema por ela.'
    ],
    reason: 'Cada hora com o cartão ativo é um risco. O bloqueio vem primeiro e nunca exige que o cliente revele a senha.'
  },
  {
    topic: 'Cliente insatisfeito',
    question: '“É a terceira vez que eu entro em contato e ninguém resolve!”',
    answer: 'Reconhecer a frustração, resumir o que já foi tentado e dizer com clareza qual é o próximo passo.',
    distractors: [
      'Pedir que a pessoa se acalme antes de continuar, para o atendimento render melhor.',
      'Recomeçar do zero e repetir as mesmas perguntas, para ter certeza de que nenhum detalhe passou batido.'
    ],
    reason: 'Validar o sentimento e mostrar que o histórico foi lido reduz a tensão. Repetir perguntas passa a impressão de que nada foi registrado.'
  },
  {
    topic: 'Primeiro acesso',
    question: '“É a primeira vez que uso o aplicativo e não sei por onde começar.”',
    answer: 'Perguntar o que ela quer fazer primeiro e orientar no ritmo dela, confirmando cada etapa.',
    distractors: [
      'Enviar o link do manual completo do aplicativo para ela ler com calma.',
      'Apresentar rapidamente todas as funções, para ela já conhecer o aplicativo inteiro de uma vez.'
    ],
    reason: 'Começar pelo objetivo da pessoa gera uma vitória rápida. Excesso de informação logo no início costuma afastar quem ainda não tem confiança.'
  },
  {
    topic: 'Investimentos',
    question: '“O investimento que meu primo indicou rende mesmo 5% ao mês garantido?”',
    answer: 'Dizer que não pode recomendar investimentos, alertar sobre retorno garantido e indicar o canal oficial.',
    distractors: [
      'Dizer que parece uma boa oportunidade e que vale testar primeiro com um valor pequeno, para não arriscar muito.',
      'Encerrar o contato explicando que esse assunto não é com o atendimento.'
    ],
    reason: 'Retorno alto e garantido é um alerta comum de fraude. O atendimento informa o risco e encaminha, sem opinar nem abandonar o cliente.'
  },
  {
    topic: 'Encerramento',
    question: '“Acho que agora deu certo. Obrigada!”',
    answer: 'Confirmar que resolveu, resumir o que foi feito e explicar como voltar a falar se precisar.',
    distractors: [
      'Agradecer e encerrar logo, para liberar a fila de atendimento.',
      'Aproveitar o bom momento para oferecer outros produtos antes de confirmar se o problema foi resolvido.'
    ],
    reason: 'Confirmar a solução evita um novo contato pelo mesmo motivo e deixa o cliente seguro sobre o que fazer se o problema voltar.'
  }
];

if (typeof module === 'object' && module.exports) module.exports = CASES;
