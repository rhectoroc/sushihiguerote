import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import { Privacidad, Seguridad, Terminos } from './pages/LegalPages';
import { CustomCursor } from './components/CustomCursor';

function App() {
  useEffect(() => {
    if (!import.meta.env.PROD) return;

    const checkVersion = async () => {
      try {
        const res = await fetch(`/version.json?t=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (data?.version && data.version !== __APP_VERSION__) {
          const reloadKey = `reloaded_${data.version}`;
          if (!sessionStorage.getItem(reloadKey)) {
            sessionStorage.setItem(reloadKey, 'true');
            window.location.reload();
          }
        }
      } catch {
        // Ignorar errores de red temporales
      }
    };

    checkVersion();

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        checkVersion();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  return (
    <Router>
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacidad" element={<Privacidad />} />
        <Route path="/seguridad" element={<Seguridad />} />
        <Route path="/terminos" element={<Terminos />} />
      </Routes>
    </Router>
  );
}

export default App;
