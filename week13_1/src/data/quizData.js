// answer is the index of the correct option (0 = A, 1 = B, 2 = C, 3 = D).

export const sprintQuiz = [
  {
    question: 'What makes a form input "controlled" in React?',
    options: ['It has a ref attribute', 'Its value is tied to React state via the value prop and an onChange handler', 'It uses the HTML required attribute', 'It is inside a <form> element'],
    answer: 1,
    explanation: 'React state is the single source of truth: value={state} shows it, and onChange writes every keystroke back to state.',
  },
  {
    question: "Why must you call e.preventDefault() in a form's onSubmit handler?",
    options: ['To prevent React from re-rendering', "To stop the browser's default behavior of reloading the page on form submission", 'To prevent the onChange event from firing', 'To stop CSS transitions during submission'],
    answer: 1,
    explanation: 'A native form submit reloads the page and wipes React state. preventDefault() keeps you in the app so you can validate and send data yourself.',
  },
  {
    question: 'For a controlled checkbox, which prop holds its state?',
    options: ['value', 'defaultChecked', 'checked', 'selected'],
    answer: 2,
    explanation: 'Checkboxes and radios are controlled with checked={boolean}, and you read e.target.checked in onChange. value is only the label of what gets submitted.',
  },
  {
    question: 'What does e.target.name give you in an onChange handler?',
    options: ['The HTML element type', 'The name attribute of the form element that triggered the event', 'The CSS class name', 'The ID of the form'],
    answer: 1,
    explanation: 'It is the name attribute you put on the input, which lets one handler know which field changed.',
  },
  {
    question: 'What is the computed property name syntax { [name]: value } used for?',
    options: ['Defining a CSS class name dynamically', 'Dynamically setting a property key on an object using a variable', 'Creating an array from a string', 'Calling a function whose name is stored in a variable'],
    answer: 1,
    explanation: 'The square brackets use the variable\'s value as the key, so { [name]: value } becomes { email: "..." } when name is "email".',
  },
  {
    question: 'How do you correctly update only one field in a form state object { name: "", email: "" }?',
    options: ['setForm({ name: "Amir" })', 'setForm(prev => ({ ...prev, name: "Amir" }))', 'form.name = "Amir"; setForm(form)', 'setForm.name("Amir")'],
    answer: 1,
    explanation: 'Spreading prev copies every other field, then name is overwritten. Option A drops email; option C mutates state, so React may not re-render.',
  },
  {
    question: 'In a controlled <select>, how do you set the selected option?',
    options: ['Set the selected attribute on the <option> elements', 'Set the value prop on the <select> element', 'Set defaultValue on each <option>', 'Use document.querySelector("select").selectedIndex'],
    answer: 1,
    explanation: 'React puts value on the <select> itself. The <option> with the matching value is shown as selected.',
  },
  {
    question: 'How do you set a default value for an UNcontrolled input?',
    options: ['value="default"', 'defaultValue="default"', 'initial="default"', 'placeholder="default"'],
    answer: 1,
    explanation: 'defaultValue sets the starting text once and then lets the DOM own it. value would make the input controlled (and read-only without onChange).',
  },
  {
    question: 'Which correctly handles multiple checkboxes (add/remove from array)?',
    options: ['onChange={e => setSkills(e.target.value)}', 'onChange={e => { if(e.target.checked) setSkills([...skills, e.target.value]); else setSkills(skills.filter(s => s !== e.target.value)); }}', 'onChange={e => setSkills(e.target.checked)}', 'onChange={e => skills.push(e.target.value)}'],
    answer: 1,
    explanation: 'Checked adds the value with a new array; unchecked filters it out. push() mutates the existing array, so React does not see a change.',
  },
  {
    question: 'What is the right approach for validating a form before submission?',
    options: ['Use document.querySelector("form").checkValidity() only', 'Build an errors object in a validate function, call setErrors if any exist, return early to skip submission', 'Only use HTML5 required attributes', 'Validate in a useEffect watching the form state'],
    answer: 1,
    explanation: 'A validate() function returns { field: message }. If it has keys, store them with setErrors and return before sending anything.',
  },
  {
    question: 'What does <input value={text} onChange={e => setText(e.target.value)} /> do when the user types?',
    options: ['Updates the DOM directly, React reads it later', 'The input is read-only since value is set', 'e.target.value captures the new text, setText updates state, React re-renders with the new value', 'The onChange handler receives a synthetic event with the old value'],
    answer: 2,
    explanation: 'This is the controlled loop: keystroke → onChange → setText → re-render → the input shows the new state.',
  },
  {
    question: 'What is useRef in forms, and when should you use it?',
    options: ['A way to store state that triggers re-renders', 'A way to hold a mutable value or reference a DOM element without causing re-renders — use for uncontrolled inputs or .focus()', 'An alternative to useState for form objects', "A hook that tracks the form's submit history"],
    answer: 1,
    explanation: 'ref.current points at the DOM node. Changing it never re-renders, which suits focus(), file inputs and reading uncontrolled values.',
  },
];

export const slideQuizzes = [
  {
    title: 'Quiz 1: Controlled vs Uncontrolled',
    questions: [
      { question: 'Who is the "source of truth" for a controlled input?', options: ['The DOM', 'React state', 'The browser cache', 'The <form> element'], answer: 1, explanation: 'In a controlled input, the value always comes from React state.' },
      { question: 'What happens to <input value="hi" /> with no onChange?', options: ['It works normally', 'It becomes read-only and React warns you', 'It becomes uncontrolled', 'It throws an error and crashes'], answer: 1, explanation: 'React keeps forcing the value back to "hi", so typing does nothing, and it logs a warning.' },
      { question: 'How do you read an uncontrolled input\'s value?', options: ['From state', 'Through a ref: inputRef.current.value', 'From props', 'With useEffect'], answer: 1, explanation: 'The DOM owns the value, so you read it from the element through a ref when you need it.' },
    ],
  },
  {
    title: 'Quiz 2: SearchBar & Lifting State',
    questions: [
      { question: 'Where should the search text live if a SearchBar and a ResultsList both need it?', options: ['Inside SearchBar only', 'In their closest common parent', 'In a global variable', 'In localStorage'], answer: 1, explanation: 'Lift state up to the nearest shared parent, then pass it down as props.' },
      { question: 'How does SearchBar tell its parent the text changed?', options: ['It edits the parent\'s state directly', 'It calls a callback prop like onSearchChange(value)', 'It dispatches a DOM event', 'It returns the value'], answer: 1, explanation: 'Children talk to parents by calling functions they receive as props.' },
      { question: 'Should the filtered list be stored in its own state?', options: ['Yes, always', 'No, compute it from the items and the query during render', 'Only with useRef', 'Only for long lists'], answer: 1, explanation: 'Filtered results are derived data. Storing them separately risks them getting out of sync.' },
    ],
  },
  {
    title: 'Quiz 3: select, textarea, checkbox & radio',
    questions: [
      { question: 'How is a controlled <textarea> written in React?', options: ['<textarea>{text}</textarea>', '<textarea value={text} onChange={...} />', '<textarea defaultText={text} />', '<textarea innerHTML={text} />'], answer: 1, explanation: 'React treats textarea like input: use the value prop, not children.' },
      { question: 'How do you know which radio in a group is selected?', options: ['Each radio has its own state', 'Compare: checked={size === "M"} for each radio', 'Use selectedIndex', 'Read the form\'s value'], answer: 1, explanation: 'One state value holds the choice, and each radio is checked when its value matches.' },
      { question: 'What groups radio buttons so only one can be chosen?', options: ['The same id', 'The same name attribute', 'The same className', 'Being inside a <div>'], answer: 1, explanation: 'Radios with the same name form one group.' },
      { question: 'In onChange for a checkbox, what should you read?', options: ['e.target.value', 'e.target.checked', 'e.target.selected', 'e.target.innerText'], answer: 1, explanation: 'checked is the true/false state of the box.' },
    ],
  },
  {
    title: 'Quiz 4: One Handler & Computed Keys',
    questions: [
      { question: 'What lets one handleChange update any field?', options: ['A switch on e.target.id', 'Each input\'s name plus { ...prev, [name]: value }', 'A separate state per field', 'useRef'], answer: 1, explanation: 'The name attribute matches the key in state, and the computed key updates that field.' },
      { question: 'In a shared handler, how do you support checkboxes too?', options: ['You cannot', 'Use type === "checkbox" ? checked : value', 'Always use checked', 'Always use value'], answer: 1, explanation: 'Checkboxes report checked; other inputs report value.' },
      { question: 'Why use setForm(prev => ...) instead of setForm({...form, ...})?', options: ['It is required by React', 'It always works from the latest state, even with quick updates', 'It is faster to type', 'It skips re-rendering'], answer: 1, explanation: 'The updater function receives the newest state, avoiding stale values.' },
    ],
  },
  {
    title: 'Quiz 5: Form Submit & Status',
    questions: [
      { question: 'Where should the submit handler go?', options: ['onClick of every input', 'onSubmit on the <form>', 'onChange on the button', 'In useRef'], answer: 1, explanation: 'onSubmit fires for both a button click and pressing Enter in a field.' },
      { question: 'Why track a status like "idle" | "loading" | "success" | "error"?', options: ['For CSS only', 'To show the right UI and disable the button while waiting', 'React requires it', 'To speed up the request'], answer: 1, explanation: 'One status value drives spinners, messages and disabled buttons clearly.' },
      { question: 'Why disable the submit button while loading?', options: ['It looks nicer', 'To stop duplicate submissions', 'To trigger validation', 'It is required by HTML'], answer: 1, explanation: 'Without it, impatient clicks send the same request several times.' },
    ],
  },
  {
    title: 'Quiz 6: Client Validation',
    questions: [
      { question: 'What should validate(form) return?', options: ['true or false only', 'An errors object like { email: "Invalid email" }', 'The form element', 'A Promise'], answer: 1, explanation: 'An object maps each field to its message, so each error can show under its field.' },
      { question: 'How do you check whether there are any errors?', options: ['errors === {}', 'Object.keys(errors).length > 0', 'errors.length > 0', 'errors == null'], answer: 1, explanation: 'Objects have no length, and {} === {} is false. Count the keys instead.' },
      { question: 'Is client-side validation enough on its own?', options: ['Yes', 'No, the server must validate too', 'Only for passwords', 'Only for emails'], answer: 1, explanation: 'Client checks help users, but anyone can bypass them. The server must re-check.' },
    ],
  },
  {
    title: 'Quiz 7: useRef Focus & File Input',
    questions: [
      { question: 'How do you focus an input from a button?', options: ['setFocus(true)', 'inputRef.current.focus()', 'document.focus(input)', 'input.autoFocus = true in state'], answer: 1, explanation: 'Attach ref={inputRef} to the input, then call focus() on ref.current.' },
      { question: 'Why are file inputs usually uncontrolled?', options: ['They are faster', 'Their value is read-only for security, so React cannot set it', 'They do not fire onChange', 'They need useEffect'], answer: 1, explanation: 'Browsers do not let scripts set a file path, so you read files from the element.' },
      { question: 'Which creates a preview URL for a chosen image?', options: ['URL.createObjectURL(file)', 'file.toURL()', 'new Image(file)', 'fetch(file)'], answer: 0, explanation: 'createObjectURL gives a temporary blob: URL that an <img> can display. Revoke it when done.' },
      { question: 'Does changing ref.current cause a re-render?', options: ['Yes', 'No'], answer: 1, explanation: 'Refs are a mutable box React does not watch, so nothing re-renders.' },
    ],
  },
  {
    title: 'Quiz 8: Accessible Forms (ARIA)',
    questions: [
      { question: 'How do you connect a <label> to an input in React?', options: ['<label for="email">', '<label htmlFor="email"> with <input id="email">', '<label name="email">', 'Place them next to each other'], answer: 1, explanation: 'JSX uses htmlFor because "for" is a JavaScript keyword. It must match the input id.' },
      { question: 'What does aria-invalid="true" tell assistive technology?', options: ['The field is hidden', 'The field currently has an error', 'The field is required', 'The field is disabled'], answer: 1, explanation: 'Screen readers announce the field as invalid.' },
      { question: 'What links an input to its error message?', options: ['aria-label', 'aria-describedby pointing at the error element\'s id', 'title', 'role="input"'], answer: 1, explanation: 'aria-describedby makes the screen reader read the error text with the field.' },
      { question: 'Why add role="alert" to an error message?', options: ['To style it red', 'So screen readers announce it as soon as it appears', 'To block submission', 'To focus it'], answer: 1, explanation: 'role="alert" is a live region that is announced immediately.' },
    ],
  },
];
