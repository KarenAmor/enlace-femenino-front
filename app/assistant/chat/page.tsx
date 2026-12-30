'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import styles from './page.module.css';

interface ChatMessage {
  id: string;
  sender: 'elena' | 'user';
  text: string;
  pendingOffline?: boolean;
  isCreditDisclaimer?: boolean;
}

interface SpeechRecognitionLike {
  lang: string;
  onresult: ((event: { results?: ArrayLike<ArrayLike<{ transcript?: string }>> }) => void) | null;
  start: () => void;
}

const STORAGE_KEY = 'enlace_femenino_chat_queue_v1';

const QUICK_PROMPTS = [
  'Separar finanzas',
  'Requisitos de crédito',
  '¿Me aprueban un préstamo?',
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    sender: 'elena',
    text: '¡Hola, María! Aquí puedes hacerme cualquier consulta sobre tu negocio. ¿En qué te puedo orientar hoy?',
  },
  {
    id: 'm2',
    sender: 'user',
    text: '¿Me aprueban un préstamo?',
    pendingOffline: true,
  },
  {
    id: 'm3',
    sender: 'elena',
    text: 'Como asistente educativa, no puedo evaluar ni aprobar créditos o préstamos directamente.',
    isCreditDisclaimer: true,
  },
];

export default function AssistantChatPage() {
  const router = useRouter();
  const [isOffline, setIsOffline] = useState(true);
  const [inputValue, setInputValue] = useState('');
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [hydrated, setHydrated] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      }
    } catch {
      // Ignorar errores de almacenamiento local
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Ignorar errores de cuota
    }
  }, [messages, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, hydrated]);

  const handleToggleConnection = () => {
    const nextOffline = !isOffline;
    setIsOffline(nextOffline);

    if (!nextOffline) {
      setMessages((prev) =>
        prev.map((msg) => (msg.pendingOffline ? { ...msg, pendingOffline: false } : msg))
      );
    }
  };

  const handleSpeak = (id: string, text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-CO';
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  const buildElenaReply = (prompt: string): ChatMessage => {
    const normalized = prompt.trim();
    const isGreeting = /^(hola|buenas|qué tal|que tal|hey|holi)\b/i.test(normalized);
    const isCredit = /préstamo|prestamo|crédito|credito|aprueban/i.test(normalized);
    const isSeparate = /separar|finanzas|bolsillo|gastos/i.test(normalized);

    if (isGreeting && !isCredit && !isSeparate) {
      return {
        id: `e-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender: 'elena',
        text: '¡Hola, María! ¿Quieres que revisemos cómo separar finanzas, requisitos de crédito o el cierre de caja de tu negocio?',
      };
    }

    if (isCredit) {
      return {
        id: `e-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender: 'elena',
        text: 'Como asistente educativa, no puedo evaluar ni aprobar créditos o préstamos directamente.',
        isCreditDisclaimer: true,
      };
    }

    if (isSeparate) {
      return {
        id: `e-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender: 'elena',
        text: 'Asigna un sueldo fijo para tu hogar y deja el resto en la caja del negocio. Así sabrás tu ganancia real cada semana.',
      };
    }

    return {
      id: `e-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'elena',
      text: 'Para solicitar crédito en una IMF suelen pedir cédula, antigüedad del negocio, soporte de ventas y referencias.',
    };
  };

  const handleSend = (rawText?: string) => {
    const clean = (rawText ?? inputValue).trim();
    if (!clean) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'user',
      text: clean,
      pendingOffline: isOffline,
    };

    const elenaMsg = buildElenaReply(clean);

    setMessages((prev) => [...prev, userMsg, elenaMsg]);
    setInputValue('');
  };

  const handleVoiceInput = () => {
    if (typeof window === 'undefined') return;
    const SpeechRecognitionCtor =
      (
        window as unknown as {
          SpeechRecognition?: new () => SpeechRecognitionLike;
          webkitSpeechRecognition?: new () => SpeechRecognitionLike;
        }
      ).SpeechRecognition ||
      (
        window as unknown as {
          webkitSpeechRecognition?: new () => SpeechRecognitionLike;
        }
      ).webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      setInputValue('¿Me aprueban un préstamo?');
      return;
    }

    const recognition = new SpeechRecognitionCtor();
    recognition.lang = 'es-CO';
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript ?? '';
      if (transcript) {
        setInputValue(transcript);
      }
    };
    recognition.start();
  };

  const pendingCount = messages.filter((m) => m.pendingOffline).length;

  return (
    <main className={styles.wrapper}>
      <div className={styles.card}>
        <div
          className={`${styles.statusBanner}${
            isOffline ? styles.bannerOffline : styles.bannerOnline
          }`}
        >
          <button
            type="button"
            className={styles.bannerPill}
            onClick={handleToggleConnection}
            title="Toca para simular cambio de red"
          >
            {isOffline
              ? `⚠️ Sin conexión · Guardando en cola local${pendingCount ? ` (${pendingCount})` : ''}`
              : '✓ En línea · Cola sincronizada'}
          </button>
          <span className={styles.cloudBadge} aria-hidden="true">
            {isOffline ? '☁️' : '✅'}
          </span>
        </div>

        <header className={styles.header}>
          <div className={styles.brandBlock}>
            <h1 className={styles.brandTitle}>Enlace Femenino</h1>
            <p className={styles.brandSub}>Asistente Elena · Texto y voz</p>
            <p className={styles.brandOrg}>DSIK Sparkassenstiftung Alemana</p>
          </div>

          <div className={styles.profileCard}>
            <Image
              src="/images/elena.png"
              alt="María"
              width={36}
              height={36}
              className={styles.profileAvatar}
              unoptimized
            />
            <div>
              <strong className={styles.profileName}>María</strong>
              <p className={styles.profileStats}>🔥 4 días · 🏅 250 pts</p>
            </div>
          </div>
        </header>

        <div className={styles.chipsRow} role="region" aria-label="Preguntas rápidas">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              className={styles.chip}
              onClick={() => handleSend(prompt)}
            >
              {prompt}
            </button>
          ))}
        </div>

        <section className={styles.chatList} aria-live="polite">
          {messages.map((msg) =>
            msg.sender === 'elena' ? (
              <div key={msg.id} className={styles.elenaRow}>
                <Image
                  src="/images/elena.png"
                  alt="Elena"
                  width={36}
                  height={36}
                  className={styles.avatar}
                  unoptimized
                />
                <div className={styles.elenaColumn}>
                  {msg.id === 'm1' && <span className={styles.senderLabel}>Elena</span>}
                  <div className={styles.elenaBubble}>
                    <p className={styles.bubbleText}>{msg.text}</p>
                    <button
                      type="button"
                      className={styles.listenBtn}
                      onClick={() => handleSpeak(msg.id, msg.text)}
                      aria-label="Escuchar respuesta de Elena"
                    >
                      🔊 {speakingId === msg.id ? 'Detener' : msg.id === 'm1' ? 'Escuchar' : ''}
                    </button>

                    {msg.isCreditDisclaimer && (
                      <div className={styles.disclaimerBox}>
                        <strong className={styles.disclaimerTitle}>
                          ⚠️ Orientación educativa general
                        </strong>
                        <p className={styles.disclaimerText}>
                          Para evaluar tu capacidad de pago, conocer si calificas o iniciar una
                          solicitud real, debes contactar directamente a un asesor de tu IMF.
                        </p>
                        <button
                          type="button"
                          className={styles.advisorBtn}
                          onClick={() => router.push('/assistant')}
                        >
                          📞 Hablar con asesora de mi IMF
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div key={msg.id} className={styles.userRow}>
                <div className={styles.userBubble}>{msg.text}</div>
                {msg.pendingOffline && (
                  <span className={styles.queueNote}>
                    🕒 Guardado sin conexión · se enviará al volver la red
                  </span>
                )}
              </div>
            )
          )}
          <div ref={endRef} />
        </section>

        <footer className={styles.composer}>
          <div className={styles.composerRow}>
            <button
              type="button"
              className={styles.voiceBtn}
              onClick={handleVoiceInput}
            >
              <span aria-hidden="true">🎤</span>
              <span>Hablar</span>
            </button>

            <input
              type="text"
              className={styles.textInput}
              placeholder="Escribe aquí tu duda..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />

            <button
              type="button"
              className={styles.sendBtn}
              onClick={() => handleSend()}
            >
              Enviar
            </button>
          </div>
          <p className={styles.footerDisclaimer}>
            💡 Educación financiera práctica. No otorga créditos automáticos.
          </p>
        </footer>

        <nav className={styles.bottomNav} aria-label="Navegación principal">
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => router.push('/assistant')}
          >
            <span className={styles.navIcon}>🗺️</span>
            <span>Mi Ruta</span>
          </button>
          <button type="button" className={`${styles.navBtn}${styles.navActive}`}>
            <span className={styles.navPillActive}>💬</span>
            <span>Asistente</span>
          </button>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => router.push('/assistant/step?id=2')}
          >
            <span className={styles.navIcon}>🧰</span>
            <span>Herramientas</span>
          </button>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => router.push('/assistant')}
          >
            <span className={styles.navIcon}>📈</span>
            <span>Mi Progreso</span>
          </button>
        </nav>
      </div>
    </main>
  );
}
