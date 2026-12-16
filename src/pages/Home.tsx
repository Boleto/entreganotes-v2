import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

export function Home() {
  const [slug, setSlug] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanSlug = slug.trim().replace(/^\/+/, '');
    if (cleanSlug) {
      navigate(`/${cleanSlug}`);
    }
  }

  return (
    <div className="home-container">
      <h1>EntregaNotes</h1>
      <p>Digite um endereço para abrir ou criar sua nota instantaneamente.</p>

      <form onSubmit={handleSubmit} className="home-form">
        <span className="prefix">/</span>
        <input
          type="text"
          placeholder="ex: minha-nota ou aula/dia1"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          autoFocus
        />
        <button type="submit">Abrir</button>
      </form>
    </div>
  );
}