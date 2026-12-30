'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './page.module.css';

export default function AssistantRoutePage() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('ruta');

  const handleListen = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(
      'Hola, María. Estás a un paso de completar tu meta de hoy. ¿Escuchamos el paso 2?'
    );
    utterance.lang = 'es-CO';
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <main className={styles.wrapper}>
      <div className={styles.phoneFrame}>
        {/* Banner Offline */}
        <div className={styles.offlineBanner}>
          <div className={styles.offlineLeft}>
            <span className={styles.offlineCheck} aria-hidden="true">✓</span>
            <span>Sin conexión · Modo Offline (2 en cola)</span>
          </div>
          <span aria-hidden="true">⬇</span>
        </div>

        <div className={styles.content}>
          {/* Header */}
          <header className={styles.header}>
            <div>
              <h1 className={styles.title}>Enlace Femenino</h1>
              <p className={styles.subtitle}>Asistente Virtual MIPYME</p>
              <p className={styles.org}>DSIK Sparkassenstiftung Alemana</p>
            </div>
            <div className={styles.profileCard}>
              <Image
                src="/images/elena.png"
                alt="Perfil de María"
                width={34}
                height={34}
                className={styles.profileAvatar}
                unoptimized
              />
              <div>
                <p className={styles.profileName}>María</p>
                <p className={styles.profileStats}>🔥 4 días · 🏅 250 pts</p>
              </div>
            </div>
          </header>

          {/* Progreso */}
          <section className={styles.progressCard}>
            <h2 className={styles.progressTitle}>Mi Ruta de Aprendizaje</h2>
            <p className={styles.progressSubtitle}>Nivel 1: Finanzas de mi Negocio</p>
            <div className={styles.progressBarTrack}>
              <div className={styles.progressBarFill}>
                65% completado (2 de 3 pasos)
              </div>
            </div>
            <p className={styles.nextGoal}>
              Próxima meta: Tu primer presupuesto · +20 pts
            </p>
          </section>

          {/* Hero Elena */}
          <section className={styles.hero}>
            <div className={styles.speechBubble}>
              <p className={styles.bubbleName}>Elena</p>
              <p className={styles.bubbleText}>
                ¡Hola, María! Estás a un paso de completar tu meta de hoy.
                ¿Escuchamos el paso 2?
              </p>
              <button
                type="button"
                className={styles.audioButton}
                onClick={handleListen}
              >
                <span aria-hidden="true">🔊</span>
                <span>{isSpeaking ? 'Detener audio' : 'Escuchar audio'}</span>
              </button>
            </div>

            <div className={styles.avatarBox}>
              <Image
                src="/images/elena.png"
                alt="Elena, guía educativa"
                width={128}
                height={155}
                className={styles.avatarImage}
                unoptimized
                priority
              />
              <button
                type="button"
                className={styles.talkBadge}
                onClick={handleListen}
              >
                🎤 Hablar
              </button>
            </div>
          </section>

          {/* Ruta de pasos */}
          <section className={styles.pathList} aria-label="Pasos de aprendizaje">
            <button type="button" className={styles.stepRow}>
              <span className={`${styles.stepCircle} ${styles.circleDone}`} aria-hidden="true">
                ✓
              </span>
              <div>
                <p className={styles.stepTitle}>1. Separar dinero de casa y negocio</p>
                <p className={styles.stepMeta}>
                  ¡Completado! <span className={styles.ptsPill}>+15 pts</span>
                </p>
              </div>
            </button>

            <button type="button" className={`${styles.stepRow} ${styles.stepOffset1}`}>
              <span className={`${styles.stepCircle} ${styles.circleActive}`} aria-hidden="true">
                🧮
              </span>
              <div>
                <p className={styles.stepTitle}>2. Calcular gastos de esta semana</p>
                <p className={styles.stepMeta}>
                  <span className={styles.activeLabel}>EN CURSO</span> · Toca para empezar (3 min)
                </p>
              </div>
            </button>

            <button type="button" className={`${styles.stepRow} ${styles.stepOffset2}`} disabled>
              <span className={`${styles.stepCircle} ${styles.circleLockedPurple}`} aria-hidden="true">
                🐷
              </span>
              <div>
                <p className={styles.stepTitle}>3. Mi ahorro para emergencias 🔒</p>
              </div>
            </button>

            <button type="button" className={`${styles.stepRow} ${styles.stepOffset3}`} disabled>
              <span className={`${styles.stepCircle} ${styles.circleLockedTeal}`} aria-hidden="true">
                📄
              </span>
              <div>
                <p className={styles.stepTitle}>4. Requisitos para mi crédito 🔒</p>
              </div>
            </button>
          </section>

          {/* Botones de acción */}
          <div className={styles.actionButtons}>
            <button type="button" className={styles.secondaryBtn}>
              <span aria-hidden="true">💬</span>
              <span>Consultar duda al asistente (Texto o Voz)</span>
            </button>
            <button type="button" className={styles.secondaryBtn}>
              <span aria-hidden="true">📞</span>
              <span>Contactar asesora IMF (Atención directa)</span>
            </button>
          </div>

          {/* Barra de chat rápido */}
          <div className={styles.chatBar}>
            <button type="button" className={styles.micBtn} aria-label="Hablar">
              🎤
            </button>
            <span className={styles.chatLabel}>
              Hablar /
              <br />
              Preguntar
            </span>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Escribe aquí tu duda..."
              className={styles.chatInput}
            />
          </div>

          <p className={styles.disclaimer}>
            💡 Educación financiera práctica. No otorga créditos automáticos.
          </p>
        </div>

        {/* Navegación inferior */}
        <nav className={styles.bottomNav} aria-label="Navegación principal">
          <button
            type="button"
            onClick={() => setActiveTab('ruta')}
            className={`${styles.navItem} ${activeTab === 'ruta' ? styles.navItemActive : ''}`}
          >
            <span aria-hidden="true">🗺️</span>
            <span>Mi Ruta</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('asistente')}
            className={`${styles.navItem} ${activeTab === 'asistente' ? styles.navItemActive : ''}`}
          >
            <span aria-hidden="true">💬</span>
            <span>Asistente</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('herramientas')}
            className={`${styles.navItem} ${activeTab === 'herramientas' ? styles.navItemActive : ''}`}
          >
            <span aria-hidden="true">🧰</span>
            <span>Herramientas</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('progreso')}
            className={`${styles.navItem} ${activeTab === 'progreso' ? styles.navItemActive : ''}`}
          >
            <span aria-hidden="true">📈</span>
            <span>Mi Progreso</span>
          </button>
        </nav>
      </div>
    </main>
  );
}

