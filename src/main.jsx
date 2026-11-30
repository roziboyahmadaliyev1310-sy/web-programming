import React from 'react';
import { createRoot } from 'react-dom/client';
import { ContactForm, ProfileEditor } from './personal-page.jsx';

const profileRoot = document.getElementById('profile-root');
const contactRoot = document.getElementById('contact-root');

if (profileRoot) createRoot(profileRoot).render(<ProfileEditor />);
if (contactRoot) createRoot(contactRoot).render(<ContactForm />);
