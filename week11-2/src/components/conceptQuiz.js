const questionBank = [
  {
    id: 'components',
    prompt: 'Why do developers split a React screen into components?',
    correctId: 'reusable-pieces',
    explanation: 'Components divide an interface into smaller pieces that can be reused and combined.',
    options: [
      { id: 'reusable-pieces', text: 'To build the UI from smaller pieces that can be reused' },
      { id: 'database', text: "To store the app's data in a database" },
      { id: 'no-html', text: 'To stop the browser from using HTML' },
    ],
  },
  {
    id: 'return-value',
    prompt: 'What does a function component normally give back to React?',
    correctId: 'ui-description',
    explanation: 'A function component returns a description of what React should display, often written as JSX.',
    options: [
      { id: 'ui-description', text: 'A description of the UI, often written as JSX' },
      { id: 'stylesheet', text: 'A CSS stylesheet file' },
      { id: 'window', text: 'A new browser window' },
    ],
  },
  {
    id: 'parent-child',
    prompt: 'A parent wants to give a name to a child component. What should it use?',
    correctId: 'prop',
    explanation: 'A parent passes a value to a child component through a prop.',
    options: [
      { id: 'prop', text: 'A prop' },
      { id: 'class-selector', text: 'A CSS class selector' },
      { id: 'reload', text: 'A page reload' },
    ],
  },
]

export function createShuffledQuestions(random = Math.random) {
  return questionBank.map((question) => {
    const options = [...question.options]
    for (let index = options.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1))
      ;[options[index], options[swapIndex]] = [options[swapIndex], options[index]]
    }
    return { ...question, options }
  })
}

export function createQuizAttempt(random = Math.random) {
  return { questions: createShuffledQuestions(random), answers: {} }
}

export function recordQuizAnswer(answers, questionId, optionId) {
  if (Object.hasOwn(answers, questionId)) return answers
  return { ...answers, [questionId]: optionId }
}

export function calculatePracticeScore(questions, answers) {
  return questions.reduce((total, question) => (
    total + (answers[question.id] === question.correctId ? 1 : 0)
  ), 0)
}
