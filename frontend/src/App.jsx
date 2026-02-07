import { NavLink, Route, Routes } from 'react-router-dom';
import Home from './routes/Home.jsx';
import About from './routes/About.jsx';
import NotFound from './routes/NotFound.jsx';

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="brand">Template Fullstack</div>
        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'link active' : 'link')}>Inicio</NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'link active' : 'link')}>Sobre</NavLink>
        </nav>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="footer">
        <span>API em /api</span>
      </footer>
    </div>
  );
}
