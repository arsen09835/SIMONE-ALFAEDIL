import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { syncAuthTokenFromUrl } from "@/lib/api";

// Prerender (scripts/prerender.mjs) bakes the home page into #root at build time
// so crawlers see real content. When that markup is present we hydrate it back
// into the normal CSR app; otherwise we do a clean client render.
const rootEl = document.getElementById("root")!;

async function bootstrap() {
  await syncAuthTokenFromUrl();
  const blankRoute = ['/servizi', '/lavori', '/richiedi-un-sopralluogo'].includes(
    window.location.pathname.replace(/\/$/, ''),
  );
  const matchesBlankShell = !blankRoute || rootEl.querySelector('.alfa-site.blank-page');
  if (rootEl.hasChildNodes() && matchesBlankShell) {
    hydrateRoot(rootEl, <App />);
  } else {
    createRoot(rootEl).render(<App />);
  }
}

void bootstrap();
