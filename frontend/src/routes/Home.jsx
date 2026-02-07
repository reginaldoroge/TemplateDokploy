import { useEffect, useState } from 'react';

export default function Home() {
  const [health, setHealth] = useState({ loading: true, data: null, error: null });

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch('/api/health');
        const json = await res.json();
        if (cancelled) return;
        setHealth({ loading: false, data: json, error: null });
      } catch (e) {
        if (cancelled) return;
        setHealth({ loading: false, data: null, error: e?.message || 'Erro' });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="card">
      <h1>Home</h1>
      <p>Pagina inicial com um ping simples no backend.</p>

      <div className="panel">
        <div className="panelTitle">/api/health</div>
        {health.loading && <div className="muted">Carregando...</div>}
        {health.error && <div className="error">Erro: {health.error}</div>}
        {health.data && (
          <pre className="pre">{JSON.stringify(health.data, null, 2)}</pre>
        )}
      </div>
    </section>
  );
}
