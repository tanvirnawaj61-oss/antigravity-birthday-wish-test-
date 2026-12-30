import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/typography.css';
import './styles/base.css';
import './styles/components.css';
import './styles/opening.css';
import './styles/phase2-shared.css';
import './styles/invitation.css';
import './styles/museum.css';
import './styles/scrapbook.css';
import './styles/letter.css';
import './styles/dream-shared.css';
import './styles/dream-experiences.css';
import './styles/phase4.css';
import { App } from './app/App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root was not found.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
