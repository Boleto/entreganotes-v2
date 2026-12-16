import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';

export function NotePage() {
  // O "*" captura tudo o que vier depois da barra (inclusive subpastas como aula/dia1)
  const { '*': slug = '' } = useParams();
  const [content, setContent] = useState('');

  return (
    <div className="note-container">
      <header className="note-header">
        <Link to="/" className="brand">EntregaNotes</Link>
        <span className="note-path">/{slug}</span>
        <span className="status">Modo local</span>
      </header>

      <textarea
        className="note-editor"
        placeholder="Comece a digitar sua nota aqui..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        autoFocus
      />
    </div>
  );
}