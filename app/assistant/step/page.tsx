'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import styles from './page.module.css';

interface QuestionItem {
  id: number;
  question: string;
  options: { key: 'A' | 'B' | 'C'; label: string }[];
  correctKey: 'A' | 'B' | 'C';
  points: number;
  explanation: string;
}

const QUESTIONS: QuestionItem[] = [
  {
    id: 1,
    question: '¿Cómo registras los gastos de tu negocio cada semana?',
    options: [
      { key: 'A', label: 'A) Saco del mismo bolsillo para todo' },
      { key: 'B', label: 'B) Apunto aparte lo que gasto en el negocio' },
      { key: 'C', label: 'C) No llevo cuenta de lo que gasto' },
    ],
    correctKey: 'B',
    points: 10,
    explanation:
      'Anotar cada gasto te ayuda a saber cuánto dinero realmente te queda para invertir y cuánto es ganancia real.',
  },
  {
    id: 2,
    question: '¿Qué debes incluir al calcular los gastos de esta semana?',
    options: [
      { key: 'A', label: 'A) Solo la compra de insumos grandes' },
      { key: 'B', label: 'B) Insumos, transporte y pagos pequeños del negocio' },
      { key: 'C', label: 'C) Únicamente el arriendo del mes' },
    ],
    correctKey: 'B',
    points: 15,
    explanation:
      'Sumar compras pequeñas y transporte evita sorpresas al cerrar la semana y protege tu capital de trabajo.',
  },
  {
    id: 3,
    question: '¿Cuál es el mejor hábito para tu ahorro de emergencias?',
    options: [
      { key: 'A', label: 'A) Guardar solo si sobra dinero a fin de año' },
      { key: 'B', label: 'B) Apartar un monto fijo pequeño en cada ciclo' },
      { key: 'C', label: 'C) Pedir un crédito rápido cada vez que falte caja' },
    ],
    correctKey: 'B',
    points: 20,
    explanation:
      'Apartar un porcentaje constante crea un colchón real para imprevistos sin comprometer tus cuentas.',
  },
];

function LessonStepContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const stepParam = Number(searchParams.get('id') ?? 2);

  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedKey, setSelectedKey] = useState<'A' | 'B' | 'C' | null>('B');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const currentQuestion = QUESTIONS[questionIndex] ?? QUESTIONS[0];
  const isCorrect = selectedKey === currentQuestion.correctKey;

  const handleSpeak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(currentQuestion.question);
    utterance.lang = 'es-CO';
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleContinue = () => {
    if (typeof window !== 'undefined') {
      window.speechSynthesis?.cancel();
    }

    if (questionIndex < QUESTIONS.length - 1) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedKey(null);
      return;
    }

    router.push(`/assistant?completedStep=${stepParam || 2}`);
  };

  return (
    <main className={styles.wrapper}>
      <div className={styles.phoneBezel}>
        <div className={styles.phoneScreen}>
          <div>
            <div className={styles.statusBar} aria-hidden="true">
              <span>9:41</span>
              <span className={styles.dynamicIsland} />
              <span className={styles.statusIcons}>
                <span>•••</span>
                <span>Wi-Fi</span>
                <span className={styles.batteryIcon}>
                  <span className={styles.batteryFill} />
                </span>
              </span>
            </div>

            <div className={styles.topSection}>
              <header className={styles.progressHeader}>
                <div className={styles.progressTopRow}>
                  <button
                    type="button"
                    className={styles.closeBtn}
                    aria-label="Volver a Mi Ruta"
                    onClick={() => router.push('/assistant')}
                  >
                    ✕
                  </button>
                  <span className={styles.stepCounter}>
                    Paso {questionIndex + 1} de {QUESTIONS.length}
                  </span>
                  <span aria-hidden="true" />
                </div>

                <div className={styles.progressBars} aria-hidden="true">
                  {QUESTIONS.map((item, idx) => (
                    <div
                      key={item.id}
                      className={`${styles.segment} ${
                        idx <= questionIndex ? styles.segmentDone : ''
                      }`}
                    />
                  ))}
                </div>
              </header>

              <div className={styles.saveRow}>
                <span className={styles.savePill}>
                  <span className={styles.saveDot} aria-hidden="true">✓</span>
                  <span>Guardando progreso</span>
                </span>
              </div>

              <section className={styles.hero}>
                <div className={styles.speechBubble}>
                  <p className={styles.questionText}>{currentQuestion.question}</p>
                  <button
                    type="button"
                    className={styles.audioButton}
                    onClick={handleSpeak}
                  >
                    <svg
                      className={styles.audioIcon}
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                    </svg>
                    <span>{isSpeaking ? 'Detener audio' : 'Escuchar audio'}</span>
                  </button>
                </div>

                <Image
                  src="/images/elena.png"
                  alt="Elena, guía educativa"
                  width={132}
                  height={162}
                  className={styles.avatarImage}
                  unoptimized
                  priority
                />
              </section>

              <section className={styles.optionsList} aria-label="Opciones de respuesta">
                {currentQuestion.options.map((option) => {
                  const isSelected = selectedKey === option.key;
                  const showCorrect = isSelected && option.key === currentQuestion.correctKey;
                  const showWrong = isSelected && option.key !== currentQuestion.correctKey;

                  return (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => setSelectedKey(option.key)}
                      className={`${styles.optionCard} ${
                        showCorrect ? styles.optionCorrect : ''
                      } ${showWrong ? styles.optionWrong : ''}`}
                    >
                      <span>{option.label}</span>
                      {showCorrect && (
                        <span className={styles.checkMark} aria-label="Respuesta correcta">
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </section>
            </div>
          </div>

          {selectedKey && (
            <section
              className={`${styles.feedbackPanel} ${
                !isCorrect ? styles.feedbackPanelError : ''
              }`}
              aria-live="polite"
            >
              <div className={styles.feedbackHeader}>
                <h2 className={styles.feedbackTitle}>
                  {isCorrect ? '¡Excelente respuesta!' : 'Buen intento, revisemos'}
                </h2>
                {isCorrect && (
                  <span className={styles.pointsBadge}>+{currentQuestion.points} pts</span>
                )}
              </div>

              <p className={styles.feedbackText}>{currentQuestion.explanation}</p>

              <button
                type="button"
                className={styles.continueButton}
                onClick={handleContinue}
              >
                <span>Continuar</span>
                <span aria-hidden="true">→</span>
              </button>

              <p className={styles.footerNote}>
                💡 Progreso guardado automáticamente en tu teléfono.
              </p>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

export default function LessonStepPage() {
  return (
    <Suspense fallback={null}>
      <LessonStepContent />
    </Suspense>
  );
}
