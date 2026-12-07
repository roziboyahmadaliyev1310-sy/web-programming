// One entry per course card. The Explore section renders these with CourseCard.
export const TOPICS = [
  { id: 'all', label: 'All' },
  { id: 'html', label: 'HTML' },
  { id: 'css', label: 'CSS' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'react', label: 'React' },
  { id: 'node', label: 'Node.js' },
  { id: 'project', label: 'Projects' },
];

export const COURSES = [
  { folder: 'week1', href: 'week1/index.html', name: 'Week 1', detail: 'HTML basics, structure, and page exercises.', topic: 'html' },
  { folder: 'week2', href: 'week2/index.html', name: 'Week 2', detail: 'Semantic HTML and page layout elements.', topic: 'html' },
  { folder: 'week3', href: 'week3/index.html', name: 'Week 3', detail: 'CSS fundamentals, selectors, and styling exercises.', topic: 'css' },
  { folder: 'week3friday', href: 'week3friday/index.html', name: 'Week 3 Friday', detail: 'Advanced CSS topics and practice activities.', topic: 'css' },
  { folder: 'week4', href: 'week4/index.html', name: 'Week 4', detail: 'JavaScript DOM and event lessons and practice.', topic: 'javascript' },
  { folder: 'week6', href: 'week6/index.html', name: 'Week 6', detail: 'Fetch API and async/await practice activities.', topic: 'javascript' },
  { folder: 'week7', href: 'week7/book-search.html', name: 'Week 7', detail: 'Search the Open Library catalog by title, author, or keyword.', topic: 'javascript' },
  { folder: 'week8', href: 'week8/index.html', name: 'Week 8', detail: 'HTML form controls and student registration practice.', topic: 'html' },
  { folder: 'week8-2', href: 'week8-2/index.html', name: 'Week 8-2', detail: 'Create an account with username, email, and password validation.', topic: 'javascript' },
  { folder: 'week9', href: 'week9/index.html', name: 'Week 9', detail: "Team 9's Lighthouse accessibility audit report.", topic: 'html' },
  { folder: 'week9-2', href: 'week9-2/index.html', name: 'Week 9-2', detail: 'Three accessibility checks, Lighthouse screenshots, and restored code.', topic: 'html' },
  { folder: 'week10', href: 'week10/index.html', name: 'Week 10', detail: 'GitHub Pages deployment, Book Search, and my personal portfolio.', topic: 'javascript' },
  { folder: 'week11', href: 'week11/index.html', name: 'Week 11-1', detail: 'Interactive component labs, React state practice, and student profiles.', topic: 'react' },
  { folder: 'week11-2', href: 'week11-2/dist/index.html', name: 'Week 11-2 · React Components & Props', detail: 'Five hands-on tasks for reusable components, props, and interactive UI.', topic: 'react' },
  { folder: 'week12', href: 'week12/index.html', name: 'Week 12 · React State, Events & Cart', detail: 'Eight interactive exercises, including a product catalog and shopping cart.', topic: 'react' },
  { folder: 'week12-2', href: 'week12-2/dist/index.html', name: 'Week 12_2 · React Effects', detail: 'Friday lessons on APIs, useEffect cleanup patterns, and quizzes.', topic: 'react' },
  { folder: 'week13_1', href: 'week13_1/dist/index.html', name: 'Week 13_1 · React Forms', detail: 'Six interactive form exercises with live validation and student previews.', topic: 'react' },
  { folder: 'week13_2', href: 'week13_2/dist/index.html', name: 'Week 13_2 · React Router & Navigation', detail: 'Portfolio SPA, course catalog, study guide, router lab, and sprint quiz.', topic: 'react' },
  { folder: 'week14', href: 'week14/dist/index.html', name: 'Week 14 · GitHub-Powered Portfolio', detail: 'GitHub-powered portfolio, Exercises 1–4 with live demos, and the repository explorer.', topic: 'react' },
  { folder: 'week14_2', href: 'week14_2/dist/index.html', name: 'Week 14_2 · Node.js Basics', detail: 'Exercises 1–4, the server lab, the grade calculator and my page server, with live demos.', topic: 'node' },
  { folder: 'group project', href: 'group%20project/index.html', name: 'Group Project', detail: 'Travel discovery, planning, and tools.', topic: 'project', kicker: 'Featured project · API Atlas' },
];
