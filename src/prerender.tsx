import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { App } from './App';

// The page as ready HTML, for search engines. postbuild.mjs puts it into index.html.
export const html = renderToString(<StaticRouter location="/"><App /></StaticRouter>);
