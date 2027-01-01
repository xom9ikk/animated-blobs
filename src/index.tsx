import { hydrate } from 'react-dom';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { registerServiceWorker } from './serviceWorker';
import './styles/index.scss';

hydrate(<BrowserRouter><App /></BrowserRouter>, document.getElementById('root'));
registerServiceWorker();
