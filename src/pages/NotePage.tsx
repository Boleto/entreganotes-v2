import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { RealtimeChannel } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

type SaveStatus =
  | 'Carregando...'
  | 'Salvo'
  | 'Salvando...'
  | 'Erro ao carregar'
  | 'Erro ao salvar';

const SAVE_DELAY_MS = 600;

function createClientId(): string {
  return globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2);
}

export function NotePage() {
  const { '*': rawSlug = '' } = useParams();
  const slug = rawSlug.trim().replace(/^\/+|\/+$/g, '');

  const [content, setContent] = useState('');
  const [status, setStatus] = useState<SaveStatus>('Carregando...');
  const [loaded, setLoaded] = useState(false);

  const clientIdRef = useRef(createClientId());
  const channelRef = useRef<RealtimeChannel | null>(null);
  const saveTimerRef = useRef<number | null>(null);
  const saveSeqRef = useRef(0);
  const isDirtyRef = useRef(false);

  // 1. Carrega a nota via RPC (sem gravar nada ao abrir)
  useEffect(() => {
    let active = true;

    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }

    saveSeqRef.current += 1;
    isDirtyRef.current = false;
    setLoaded(false);
    setContent('');
    setStatus('Carregando...');

    if (!slug) {
      setStatus('Erro ao carregar');
      return;
    }

    async function fetchNote() {
      const { data, error } = await supabase.rpc('get_note', { p_slug: slug });

      if (!active) return;

      if (error) {
        console.error(error);
        setStatus('Erro ao carregar');
        return;
      }

      setContent(typeof data === 'string' ? data : '');
      setStatus('Salvo');
      setLoaded(true);
    }

    fetchNote();

    return () => {
      active = false;
      saveSeqRef.current += 1;
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
    };
  }, [slug]);

  // 2. Sync em tempo real via Broadcast (funciona com RLS fechada e sem eco próprio)
  useEffect(() => {
    if (!slug) return;

    const channel = supabase
      .channel(`note:${slug}`, {
        config: { broadcast: { self: false } },
      })
      .on('broadcast', { event: 'note_updated' }, ({ payload }) => {
        const data = payload as { content?: string; clientId?: string } | undefined;
        if (!data || typeof data.content !== 'string') return;
        if (data.clientId === clientIdRef.current) return;

        // Não sobrescreve enquanto há digitação pendente no debounce local
        if (isDirtyRef.current) return;

        setContent((atual) => (atual === data.content ? atual : data.content!));
        setStatus('Salvo');
      })
      .subscribe();

    channelRef.current = channel;

    return () => {
      channelRef.current = null;
      supabase.removeChannel(channel);
    };
  }, [slug]);

  // 3. Só agenda salvamento quando o usuário realmente digita
  function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
    const nextValue = e.target.value;
    setContent(nextValue);

    if (!loaded || !slug) return;

    isDirtyRef.current = true;
    setStatus('Salvando...');

    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current);
    }

    const currentSeq = ++saveSeqRef.current;
    const targetSlug = slug;

    saveTimerRef.current = window.setTimeout(async () => {
      saveTimerRef.current = null;

      const { error } = await supabase.rpc('save_note', {
        p_slug: targetSlug,
        p_content: nextValue,
      });

      // Descarta resposta antiga se o usuário já digitou algo novo ou trocou de nota
      if (currentSeq !== saveSeqRef.current) return;

      if (error) {
        console.error(error);
        setStatus('Erro ao salvar');
        return;
      }

      isDirtyRef.current = false;
      setStatus('Salvo');

      void channelRef.current?.send({
        type: 'broadcast',
        event: 'note_updated',
        payload: {
          content: nextValue,
          clientId: clientIdRef.current,
        },
      });
    }, SAVE_DELAY_MS);
  }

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
        onChange={handleChange}
        disabled={!loaded}
        autoFocus
      />
    </div>
  );
}