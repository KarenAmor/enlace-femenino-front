'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import styles from './page.module.css';

const CHECKLIST_STORAGE_KEY = 'enlace_femenino_credit_checklist_v1';
const POINTS_STORAGE_KEY = 'enlace_femenino_tool_points_v1';

export default function ProgressPage() {
  const router = useRouter();
  const [isOffline, setIsOffline] = useState(true);
  const [points, setPoints] = useState(250);
  const [creditDoneCount, setCreditDoneCount] = useState(1);

  useEffect(() => {
    try {
      const savedPoints = window.localStorage.getItem(POINTS_STORAGE_KEY);
      if (savedPoints) {
        const parsedPts = Number(savedPoints);
        if (!Number.isNaN(parsedPts) && parsedPts >= 250) {
          setPoints(parsedPts);
        }
      }

      const savedChecklist = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (savedChecklist) {
        const parsed = JSON.parse(savedChecklist) as string[];
        if (Array.isArray(parsed)) {
          setCreditDoneCount(parsed.length);
        }
      }
    } catch {
      // Ignorar errores de almacenamiento local
    }
  }, []);

  const isCreditReady = creditDoneCount >= 4;
  const lessonsDone = isCreditReady ? 2 : 1;
  const progressPct = Math.round((lessonsDone / 4) * 100);

  const handleDownloadSummary = () => {
    window.print();
  };

  return (
    <main className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.offlineBanner}>
          <button
            type="button"
            className={styles.offlinePill}
            onClick={() => setIsOffline((prev) => !prev)}
            title="Toca para alternar estado de conexión"
          >
            {isOffline
              ? '✓ Funcionando sin conexión · Modo Offline'
              : '☁️ Conectado · Sincronización lista'}
          </button>
          <span className={styles.downloadIcon} aria-hidden="true">
            ⬇️
          </span>
        </div>

        <header className={styles.header}>
          <div className={styles.brandBlock}>
            <h1 className={styles.brandTitle}>Enlace Femenino</h1>
            <p className={styles.brandSub}>Mi Progreso</p>
            <p className={styles.brandOrg}>DSIK Sparkassenstiftung Alemana</p>
          </div>

          <div className={styles.profileCard}>
            <Image
              src="/images/elena.png"
              alt="María"
              width={32}
              height={32}
              className={styles.profileAvatar}
              unoptimized
            />
            <span className={styles.profileText}>
              <strong>María</strong> · Nivel 1
            </span>
          </div>
        </header>

        <section className={styles.statsGrid} aria-label="Resumen de progreso">
          <div className={styles.statCard}>
            <span className={styles.statEmoji} aria-hidden="true">
              🔥
            </span>
            <strong className={`${styles.statValue} ${styles.valueOrange}`}>
              4 días
            </strong>
            <span className={styles.statLabel}>Racha activa</span>
          </div>

          <div className={styles.statCard}>
            <span className={styles.statEmoji} aria-hidden="true">
              🏅
            </span>
            <strong className={`${styles.statValue} ${styles.valueGold}`}>
              {points} pts
            </strong>
            <span className={styles.statLabel}>Puntos ganados</span>
          </div>

          <div className={styles.statCard}>
            <span className={styles.statEmoji} aria-hidden="true">
              📚
            </span>
            <strong className={`${styles.statValue} ${styles.valueDark}`}>
              {lessonsDone} de 4
            </strong>
            <span className={styles.statLabel}>Lecciones hechas</span>
          </div>
        </section>

        <section className={styles.progressCard}>
          <h2 className={styles.progressTitle}>
            Avance general de aprendizaje: {progressPct}%
          </h2>
          <div
            className={styles.progressTrack}
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className={styles.progressFill}
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <p className={styles.progressSub}>
            {lessonsDone} de 4 lecciones de finanzas completadas
          </p>
        </section>

        <section className={styles.achievementsSection}>
          <h2 className={styles.sectionTitle}>Logros de mi negocio</h2>
          <p className={styles.sectionSub}>
            Medallas ganadas al aplicar lo aprendido en tu negocio
          </p>

          <div className={styles.achievementList}>
            <article className={`${styles.achievementCard} ${styles.unlockedCard}`}>
              <div className={styles.badgeBoxGreen}>
                <svg viewBox="0 0 64 56" className={styles.badgeSvg} aria-hidden="true">
                  <rect x="6" y="14" width="22" height="20" rx="4" fill="#c78d59" stroke="#2c3e35" strokeWidth="2.2" />
                  <rect x="11" y="9" width="12" height="7" rx="1.5" fill="#63b587" stroke="#2c3e35" strokeWidth="1.8" />
                  <circle cx="22" cy="24" r="2.2" fill="#f7d779" />
                  <line x1="32" y1="8" x2="32" y2="38" stroke="#538068" strokeWidth="2" strokeDasharray="3 3" />
                  <rect x="36" y="14" width="22" height="20" rx="4" fill="#a87043" stroke="#2c3e35" strokeWidth="2.2" />
                  <rect x="41" y="9" width="12" height="7" rx="1.5" fill="#4f9e73" stroke="#2c3e35" strokeWidth="1.8" />
                  <circle cx="52" cy="24" r="2.2" fill="#f7d779" />
                  <text x="32" y="50" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1e4d37">
                    Caja separada
                  </text>
                </svg>
              </div>
              <div className={styles.achievementInfo}>
                <div className={styles.achievementTopRow}>
                  <h3 className={styles.achievementTitle}>Caja separada</h3>
                  <span className={styles.unlockedPill}>¡Logrado! +100 pts</span>
                </div>
                <p className={styles.achievementDesc}>
                  Separaste el dinero de tu casa y de tu negocio
                </p>
              </div>
              <span className={styles.checkCircle} aria-hidden="true">
                ✓
              </span>
            </article>

            <article className={`${styles.achievementCard} ${styles.lockedCard}`}>
              <div className={styles.badgeBoxMuted}>
                <svg viewBox="0 0 64 56" className={styles.badgeSvg} aria-hidden="true">
                  <rect x="12" y="8" width="28" height="40" rx="4" fill="#e9edf0" stroke="#7c8a96" strokeWidth="2.2" />
                  <line x1="18" y1="18" x2="34" y2="18" stroke="#9aa7b2" strokeWidth="2" />
                  <line x1="18" y1="26" x2="34" y2="26" stroke="#9aa7b2" strokeWidth="2" />
                  <line x1="18" y1="34" x2="30" y2="34" stroke="#9aa7b2" strokeWidth="2" />
                  <rect x="30" y="22" width="20" height="26" rx="3" fill="#cfd6dc" stroke="#6d7c89" strokeWidth="2" />
                  <rect x="34" y="26" width="12" height="6" rx="1" fill="#edf1f4" />
                  <circle cx="36" cy="37" r="1.5" fill="#6d7c89" />
                  <circle cx="40" cy="37" r="1.5" fill="#6d7c89" />
                  <circle cx="44" cy="37" r="1.5" fill="#6d7c89" />
                  <circle cx="36" cy="42" r="1.5" fill="#6d7c89" />
                  <circle cx="40" cy="42" r="1.5" fill="#6d7c89" />
                  <circle cx="44" cy="42" r="1.5" fill="#6d7c89" />
                </svg>
              </div>
              <div className={styles.achievementInfo}>
                <h3 className={styles.achievementTitle}>Primera semana registrada</h3>
                <p className={styles.achievementDesc}>
                  Registra 7 días de ingresos y gastos (Bloqueado)
                </p>
              </div>
              <span className={styles.lockIcon} aria-hidden="true">
                🔒
              </span>
            </article>

            <article
              className={`${styles.achievementCard} ${
                isCreditReady ? styles.unlockedCard : styles.lockedCard
              }`}
            >
              <div className={isCreditReady ? styles.badgeBoxGreen : styles.badgeBoxMuted}>
                <svg viewBox="0 0 64 56" className={styles.badgeSvg} aria-hidden="true">
                  <path
                    d="M16 8h22l10 10v30H16z"
                    fill="#e9edf0"
                    stroke={isCreditReady ? '#2d7a55' : '#7c8a96'}
                    strokeWidth="2.2"
                  />
                  <text
                    x="30"
                    y="28"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="800"
                    fill={isCreditReady ? '#216e49' : '#6f7e8a'}
                  >
                    IMF
                  </text>
                  <line x1="22" y1="35" x2="39" y2="35" stroke="#9aa7b2" strokeWidth="2.2" />
                  <line x1="22" y1="41" x2="34" y2="41" stroke="#9aa7b2" strokeWidth="2.2" />
                </svg>
              </div>
              <div className={styles.achievementInfo}>
                <div className={styles.achievementTopRow}>
                  <h3 className={styles.achievementTitle}>Lista para mi crédito</h3>
                  {isCreditReady && (
                    <span className={styles.unlockedPill}>¡Logrado!</span>
                  )}
                </div>
                <p className={styles.achievementDesc}>
                  {isCreditReady
                    ? 'Completaste los 4 requisitos en Herramientas'
                    : `Completa el módulo de requisitos de crédito (${creditDoneCount}/4)`}
                </p>
              </div>
              <span
                className={isCreditReady ? styles.checkCircle : styles.lockIcon}
                aria-hidden="true"
              >
                {isCreditReady ? '✓' : '🔒'}
              </span>
            </article>
          </div>
        </section>

        <div className={styles.bottomActions}>
          <button
            type="button"
            className={styles.downloadCta}
            onClick={handleDownloadSummary}
          >
            ⬇️ Descargar mi resumen para el asesor IMF
          </button>
          <p className={styles.downloadSub}>
            Genera un reporte PDF con tus avances para mostrar en tu IMF
          </p>
          <p className={styles.legalNote}>
            💡 Educación financiera práctica. No otorga créditos automáticos.
          </p>
        </div>

        <nav className={styles.bottomNav} aria-label="Navegación principal">
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => router.push('/assistant')}
          >
            <span className={styles.navIcon}>🗺️</span>
            <span>Mi Ruta</span>
          </button>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => router.push('/assistant/chat')}
          >
            <span className={styles.navIcon}>💬</span>
            <span>Asistente</span>
          </button>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => router.push('/tools')}
          >
            <span className={styles.navIcon}>🧰</span>
            <span>Herramientas</span>
          </button>
          <button type="button" className={`${styles.navBtn} ${styles.navActive}`}>
            <span className={styles.navTopBar} />
            <span className={styles.navIcon}>📈</span>
            <span>Mi Progreso</span>
          </button>
        </nav>
      </div>
    </main>
  );
}
