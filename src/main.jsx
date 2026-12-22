import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { projects } from './data/portfolio';

const [page, slug] = location.pathname.split('/').filter(Boolean);
const project = projects.find(item => item.slug === slug);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App work={page === 'work'} project={project} />
  </StrictMode>
);
