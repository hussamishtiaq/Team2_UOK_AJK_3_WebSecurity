import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/manrope';
import './index.css';

createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>);
