// Build-time render used by scripts/prerender.mjs; never shipped to the browser.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { StoreProvider } from './stores/StoreContext';
import { RootStore } from './stores/RootStore';
import App from './App';

export { PAGES, SITE_URL } from './seo';

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StoreProvider store={new RootStore()}>
        <StaticRouter location={url}>
          <App isDev={false} />
        </StaticRouter>
      </StoreProvider>
    </StrictMode>,
  );
}
