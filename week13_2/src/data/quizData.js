// answer is the index of the correct option (0 = A, 1 = B, 2 = C, 3 = D).

export const sprintQuiz = [
  {
    question: 'What is a Single Page Application (SPA)?',
    options: ['A website with only one page of content', 'An app that loads one HTML page and swaps views with JavaScript instead of requesting new pages', 'A page that cannot use links', 'A site that only works offline'],
    answer: 1,
    explanation: 'The browser loads one HTML document; React Router changes the URL and renders different components without a full reload.',
  },
  {
    question: 'Which component must wrap your app so routing hooks and <Routes> work?',
    options: ['<Switch>', '<BrowserRouter>', '<RouterView>', '<Outlet>'],
    answer: 1,
    explanation: 'BrowserRouter provides the routing context that Routes, Link and all the hooks read from. Switch is the old v5 name.',
  },
  {
    question: 'Why use <Link to="/about"> instead of <a href="/about">?',
    options: ['Link is styled automatically', 'Link changes the URL without reloading the page, so React state is kept', 'a tags do not work in React', 'Link makes the page load from the server faster'],
    answer: 1,
    explanation: 'An <a href> makes the browser request a new document, restarting the app. Link updates history and renders the new route instantly.',
  },
  {
    question: 'What does NavLink add compared with Link?',
    options: ['It opens in a new tab', 'It knows when it matches the current URL and gets an active class / aria-current', 'It prefetches data', 'It only works inside <nav>'],
    answer: 1,
    explanation: 'NavLink is a Link that can style itself as active, either with the default "active" class or a className={({ isActive }) => ...} function.',
  },
  {
    question: 'For the route path="/courses/:id", what does useParams() return at /courses/react302?',
    options: ['"react302"', '{ id: "react302" }', '{ id: 302 }', '["courses", "react302"]'],
    answer: 1,
    explanation: 'useParams returns an object whose keys are the :names in the path. Values are always strings.',
  },
  {
    question: 'What does <Route path="*" element={<NotFound />} /> do?',
    options: ['Matches only the home page', 'Matches any URL that no other route matched, for a 404 page', 'Matches every URL and overrides all routes', 'Redirects to "/"'],
    answer: 1,
    explanation: 'The * path is the catch-all. Routes ranks matches, so specific routes still win and * only renders when nothing else fits.',
  },
  {
    question: 'In a nested route, where does the child route render?',
    options: ['At the top of the page', 'Wherever the parent component places <Outlet />', 'In a new browser tab', 'After the footer automatically'],
    answer: 1,
    explanation: 'The parent layout decides the spot with <Outlet />. Without it, the child route has nowhere to render.',
  },
  {
    question: 'What is an index route?',
    options: ['A route that lists all routes', 'The default child that renders at the parent\'s exact path', 'The first route in the file', 'A route for /index.html'],
    answer: 1,
    explanation: '<Route index element={<Overview />} /> renders inside the parent\'s Outlet when the URL is exactly the parent path, e.g. /dashboard.',
  },
  {
    question: 'What does navigate("/success", { replace: true }) do?',
    options: ['Opens /success in a new tab', 'Goes to /success and replaces the current history entry, so Back skips the old page', 'Reloads /success from the server', 'Replaces the whole route config'],
    answer: 1,
    explanation: 'replace overwrites the current entry instead of pushing a new one, which is ideal after logins and form submissions.',
  },
  {
    question: 'How do you go back one page from code?',
    options: ['navigate("back")', 'navigate(-1)', 'history.pop()', 'useBack()'],
    answer: 1,
    explanation: 'navigate accepts a number to move through history: -1 is back, 1 is forward.',
  },
  {
    question: 'Which hook reads and updates the query string, e.g. ?q=react&sort=year?',
    options: ['useParams', 'useSearchParams', 'useQuery', 'useLocation only'],
    answer: 1,
    explanation: 'useSearchParams returns [searchParams, setSearchParams]. searchParams.get("q") reads a value; setSearchParams updates the URL.',
  },
  {
    question: 'How does a typical ProtectedRoute block logged-out users?',
    options: ['It throws an error', 'It returns <Navigate to="/login" replace /> when there is no user, otherwise its children', 'It hides the link in the nav', 'It deletes the route'],
    answer: 1,
    explanation: 'Rendering <Navigate> redirects during render. Passing state={{ from }} lets the login page send the user back afterwards.',
  },
];

export const conceptQuizzes = [
  {
    title: 'Quiz 1: Setup & Routes',
    questions: [
      { question: 'Which package provides BrowserRouter, Routes and Link for web apps?', options: ['react-dom', 'react-router-dom', 'react-navigation', 'vite-router'], answer: 1, explanation: 'react-router-dom is the web binding of React Router.' },
      { question: 'What does <Routes> do?', options: ['Renders every Route at once', 'Looks at the URL and renders the best matching Route', 'Creates links', 'Stores history'], answer: 1, explanation: 'Routes picks the single best match among its Route children.' },
      { question: 'Where should the path="*" route go?', options: ['First', 'Anywhere; Routes ranks by specificity, but it is clearest last', 'Inside every route', 'In index.html'], answer: 1, explanation: 'v6 ranks routes, so order matters less, but putting the catch-all last keeps the config readable.' },
    ],
  },
  {
    title: 'Quiz 2: Link & NavLink',
    questions: [
      { question: 'What does <Link> render in the DOM?', options: ['A <button>', 'An <a> tag with an href, with clicks handled by the router', 'A <div>', 'Nothing'], answer: 1, explanation: 'It is a real <a>, so it is accessible and can open in a new tab, but normal clicks are intercepted.' },
      { question: 'Why add "end" to <NavLink to="/">?', options: ['To end the list of links', 'So Home is only active at exactly "/", not on every page', 'To disable it', 'To make it the last route'], answer: 1, explanation: 'Every path starts with "/", so without end the Home link would look active everywhere.' },
      { question: 'What attribute does NavLink set on the active link for screen readers?', options: ['aria-hidden', 'aria-current="page"', 'role="active"', 'tabindex="0"'], answer: 1, explanation: 'aria-current="page" tells assistive tech which link is the current page.' },
    ],
  },
  {
    title: 'Quiz 3: useParams',
    questions: [
      { question: 'What type are values from useParams?', options: ['Numbers', 'Strings', 'Whatever type you stored', 'Booleans'], answer: 1, explanation: 'URLs are text, so compare with strings or convert with Number().' },
      { question: 'How do you get both values from /users/:userId/posts/:postId?', options: ['Call useParams twice', 'const { userId, postId } = useParams()', 'useParams("userId", "postId")', 'You cannot'], answer: 1, explanation: 'All params come back in one object.' },
      { question: 'What should a detail page do when the id is not found?', options: ['Crash', 'Show a "not found" message with a link back', 'Show the first item', 'Reload'], answer: 1, explanation: 'Users can type any URL, so always handle a missing item.' },
    ],
  },
  {
    title: 'Quiz 4: useNavigate',
    questions: [
      { question: 'When is useNavigate better than <Link>?', options: ['Never', 'After an action in code, like a successful form submit', 'For every menu link', 'For external sites'], answer: 1, explanation: 'Use Link for things users click to go somewhere; use navigate when code decides, e.g. after saving.' },
      { question: 'What is the difference between push and replace?', options: ['None', 'Push adds a history entry; replace overwrites the current one', 'Replace reloads the page', 'Push opens a new tab'], answer: 1, explanation: 'With replace, Back will not return to the replaced page.' },
      { question: 'Can you call navigate() directly while rendering?', options: ['Yes, always', 'No: call it in an event handler or effect, or render <Navigate> instead', 'Only in class components', 'Only once'], answer: 1, explanation: 'Navigating during render causes warnings and loops; use <Navigate> for render-time redirects.' },
    ],
  },
  {
    title: 'Quiz 5: Nested Routes & Outlet',
    questions: [
      { question: 'Why use a layout route?', options: ['To load CSS', 'To share UI such as a header or sidebar across several pages', 'To speed up the server', 'To avoid using Routes'], answer: 1, explanation: 'The layout stays mounted while the child in <Outlet /> changes.' },
      { question: 'Child route paths like path="profile" are...', options: ['Absolute from the site root', 'Relative to the parent route path', 'Ignored', 'Only for 404 pages'], answer: 1, explanation: 'Inside /settings, path="profile" means /settings/profile.' },
      { question: 'What renders in the Outlet at the exact parent path?', options: ['Nothing, always', 'The index route', 'The first child', 'The 404 route'], answer: 1, explanation: 'The index route is the default child.' },
    ],
  },
  {
    title: 'Quiz 6: useSearchParams',
    questions: [
      { question: 'What is a good reason to keep a search filter in the URL?', options: ['It is faster', 'The result can be bookmarked, shared and restored with Back', 'React requires it', 'It hides the data'], answer: 1, explanation: 'The URL becomes the state, so a link reproduces exactly the same view.' },
      { question: 'What does searchParams.get("page") return when ?page is missing?', options: ['0', 'null', '""', 'undefined'], answer: 1, explanation: 'URLSearchParams.get returns null for missing keys, so give it a default with ?? .' },
      { question: 'How do you change one param and keep the others?', options: ['setSearchParams({ q })', 'Copy into new URLSearchParams(searchParams), set the key, then setSearchParams(copy)', 'Edit location.search directly', 'Reload the page'], answer: 1, explanation: 'Passing a fresh object replaces all params; copying first keeps the rest.' },
    ],
  },
  {
    title: 'Quiz 7: Protected Routes',
    questions: [
      { question: 'What does <Navigate to="/login" replace /> do when rendered?', options: ['Shows a link', 'Redirects immediately, replacing the current entry', 'Opens a popup', 'Nothing until clicked'], answer: 1, explanation: 'Navigate is a component that redirects as soon as it renders.' },
      { question: 'Why pass state={{ from: location.pathname }} to the login redirect?', options: ['For styling', 'So the login page can send the user back to the page they wanted', 'To log errors', 'It is required'], answer: 1, explanation: 'After login, navigate(from, { replace: true }) returns them to their original page.' },
      { question: 'Is a client-side ProtectedRoute enough to secure data?', options: ['Yes', 'No: the server must also check permissions on every request', 'Only with HTTPS', 'Only in production'], answer: 1, explanation: 'It only hides UI. Anyone can read the JavaScript, so real protection happens on the server.' },
    ],
  },
];
