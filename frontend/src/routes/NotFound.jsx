import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="card">
      <h1>404</h1>
      <p className="muted">Rota nao encontrada.</p>
      <Link className="button" to="/">Voltar</Link>
    </section>
  );
}
