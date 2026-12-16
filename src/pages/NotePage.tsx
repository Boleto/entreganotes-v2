import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';

type SaveStatus = 'Carregando...' | 'Salvo' | 'Salvando...' | 'Erro ao salvar';

export function NotePage() {
  const { '*': slug = '' } = useParams();
  const [content, setContent] = useState('');
  const [status, setStatus] = useState<SaveStatus>('Carregando...');
  const [loaded, setLoaded] = useState(false);

  // 1. Busca a nota no banco quando a página abre
  useEffect(() => {
    let active = true;
    setLoaded(false);
    setStatus('Carregando...');

    async function fetchNote() {
      const { data, error } = await supabase
        .from('notes')
        .select('content')
        .eq('slug', slug)
        .maybeSingle();

      if (!active) return;

      if (error) {
        console.error(error);
        setStatus('Erro ao salvar');
        return;
      }

      setContent(data?.content ?? '');
      setStatus('Salvo');
      setLoaded(true);
    }

    fetchNote();
    return () => {
      active = false;
    };
  }, [slug]);

  // 2. Salva automaticamente 600ms depois que você para de digitar
  useEffect(() => {
    if (!loaded) return;

    setStatus('Salvando...');
    const timer = setTimeout(async () => {
      const { error } = await supabase.from('notes').upsert({
        slug,
        content,
        updated_at: new Date().toISOString(),
      });

      if (error) {
        console.error(error);
        setStatus('Erro ao salvar');
      } else {
        setStatus('Salvo');
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [content, slug, loaded]);

  return (
    <div className="note-container">
      <header className="note-header">
        <Link to="/" className="brand">EntregaNotes</Link>
        <span className="note-path">/{slug}</span>
        <span className="status">{status}</span>
      </header>

      <textarea
        className="note-editor"
        placeholder="Comece a digitar sua nota aqui..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        disabled={!loaded}
        autoFocus
      />
    </div>
  );
}