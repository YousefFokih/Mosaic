import { useEffect, useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { ProductionGuide } from './components/ProductionGuide';
import { isGuideHash } from './lib/nav';

type AppMode = 'landing' | 'guide';

const LANDING_HASHES = new Set(['top', 'story', 'episodes', 'workshop', 'landing']);

function modeFromHash(hash: string): AppMode {
  const clean = hash.replace(/^#/, '').trim();
  if (clean && LANDING_HASHES.has(clean)) return 'landing';
  if (isGuideHash(hash) || !clean) return 'guide';
  return 'guide';
}

export default function App() {
  const [mode, setMode] = useState<AppMode>(() => modeFromHash(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      const nextHash = window.location.hash;
      const nextMode = modeFromHash(nextHash);
      setMode((prev) => {
        if (prev !== nextMode) {
          window.setTimeout(() => {
            const targetId = nextHash.replace(/^#/, '').trim();
            const el = targetId && targetId !== 'top' && targetId !== 'guide'
              ? document.getElementById(targetId)
              : null;
            if (el) {
              el.scrollIntoView({ block: 'start', behavior: 'instant' });
            } else {
              window.scrollTo({ top: 0, behavior: 'instant' });
            }
          }, 0);
        }
        return nextMode;
      });
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return mode === 'guide' ? <ProductionGuide /> : <LandingPage />;
}
