import React from 'react';
import { createRoot } from 'react-dom/client';
import { ContactForm, ProfileEditor } from './personal-page.jsx';
import { CourseExplorer } from './components/CourseExplorer.jsx';

const roots = [
  ['profile-root', <ProfileEditor />],
  ['courses-root', <CourseExplorer />],
  ['contact-root', <ContactForm />],
];

for (const [id, element] of roots) {
  const container = document.getElementById(id);
  if (container) createRoot(container).render(<React.StrictMode>{element}</React.StrictMode>);
}
