import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './index.css';
import './assets/css/global.css';

import App from './router/Router.jsx';
import { AutentProvider } from './context/autentContext';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AutentProvider>
            <App />
        </AutentProvider>
    </StrictMode>
);