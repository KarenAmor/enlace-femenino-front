'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import styles from './page.module.css';

interface CountryOption {
  code: string;
  name: string;
}

const COUNTRIES: CountryOption[] = [
  { code: 'CO', name: 'Colombia' },
  { code: 'MX', name: 'México' },
  { code: 'BO', name: 'Bolivia' },
  { code: 'EC', name: 'Ecuador' },
  { code: 'CU', name: 'Cuba' },
];

function CountryFlag({ code }: { code: string }) {
  switch (code) {
    case 'CO':
      return (
        <svg className={styles.flagBadge} viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="8" fill="#FCD116" />
          <rect y="8" width="24" height="4" fill="#003893" />
          <rect y="12" width="24" height="4" fill="#CE1126" />
        </svg>
      );
    case 'MX':
      return (
        <svg className={styles.flagBadge} viewBox="0 0 24 16" aria-hidden="true">
          <rect width="8" height="16" fill="#006847" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#CE1126" />
          <circle cx="12" cy="8" r="2" fill="#8B5A2B" />
        </svg>
      );
    case 'BO':
      return (
        <svg className={styles.flagBadge} viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="5.33" fill="#D52B1E" />
          <rect y="5.33" width="24" height="5.33" fill="#F9E300" />
          <rect y="10.66" width="24" height="5.34" fill="#007934" />
        </svg>
      );
    case 'EC':
      return (
        <svg className={styles.flagBadge} viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="8" fill="#FFD100" />
          <rect y="8" width="24" height="4" fill="#0033A0" />
          <rect y="12" width="24" height="4" fill="#EF3340" />
        </svg>
      );
    default:
      return (
        <svg className={styles.flagBadge} viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="3.2" fill="#002A8F" />
          <rect y="3.2" width="24" height="3.2" fill="#FFFFFF" />
          <rect y="6.4" width="24" height="3.2" fill="#002A8F" />
          <rect y="9.6" width="24" height="3.2" fill="#FFFFFF" />
          <rect y="12.8" width="24" height="3.2" fill="#002A8F" />
          <polygon points="0,0 11,8 0,16" fill="#CF142B" />
        </svg>
      );
  }
}

export default function WelcomePage() {
  const router = useRouter();
  const [selectedCountry, setSelectedCountry] = useState<string>('CO');
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [imgError, setImgError] = useState<boolean>(false);

  const handleListenNotice = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const message =
      'Hola, soy Elena, tu guía educativa. Esta herramienta es solo para educación financiera de tu negocio, funciona sin internet y tus datos son privados. No aprueba ni otorga créditos automáticos.';

    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = 'es-CO';
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleStart = () => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('ef_selected_country', selectedCountry);
      window.speechSynthesis?.cancel();
    }
    router.push(`/assistant?country=${selectedCountry}`);
  };

  return (
    <main className={styles.wrapper}>
      <div className={styles.phoneFrame}>
        {/* Badge superior */}
        <div className={styles.badge}>
          <span className={styles.badgeIcon} aria-hidden="true">✓</span>
          <span>Conexión segura · Educación MIPYME</span>
        </div>

        {/* Título */}
        <header className={styles.header}>
          <h1 className={styles.title}>Enlace Femenino</h1>
          <p className={styles.subtitle}>Asistente Virtual MIPYME</p>
          <p className={styles.org}>DSIK Sparkassenstiftung Alemana</p>
        </header>

        {/* Hero Elena */}
        <section className={styles.hero}>
          <div className={styles.speechBubble}>
            <p>
              ¡Hola! Soy Elena, tu guía educativa. Te acompañaré a ordenar las
              cuentas de tu negocio paso a paso. ¿Empezamos?
            </p>
          </div>
          <div className={styles.avatarContainer}>
            {!imgError ? (
              <Image
                src="/images/elena.png"
                alt="Elena, guía educativa de Enlace Femenino"
                width={165}
                height={200}
                className={styles.avatarImage}
                unoptimized
                priority
                onError={() => setImgError(true)}
              />
            ) : (
              <div className={styles.avatarFallback} aria-label="Elena, guía educativa">
                <span>Elena</span>
                <small>Guía MIPYME</small>
              </div>
            )}
          </div>
        </section>

        {/* Tarjeta de 3 beneficios + botón de audio */}
        <section className={styles.benefitsCard}>
          <div className={styles.benefitItem}>
            <span className={`${styles.iconBox} ${styles.iconGreen}`} aria-hidden="true">
              💡
            </span>
            <div>
              <h2 className={styles.benefitTitle}>Es solo educación</h2>
              <p className={styles.benefitDesc}>
                Consejos prácticos para tu negocio, sin trámites.
              </p>
            </div>
          </div>

          <div className={styles.benefitItem}>
            <span className={`${styles.iconBox} ${styles.iconBlue}`} aria-hidden="true">
              ☁️
            </span>
            <div>
              <h2 className={styles.benefitTitle}>Funciona sin internet</h2>
              <p className={styles.benefitDesc}>
                Úsala en tu negocio incluso sin señal.
              </p>
            </div>
          </div>

          <div className={styles.benefitItem}>
            <span className={`${styles.iconBox} ${styles.iconAmber}`} aria-hidden="true">
              🔒
            </span>
            <div>
              <h2 className={styles.benefitTitle}>Tus datos son privados</h2>
              <p className={styles.benefitDesc}>
                Tu información está guardada de forma segura.
              </p>
            </div>
          </div>

          <button
            type="button"
            className={styles.audioButton}
            onClick={handleListenNotice}
          >
            <span aria-hidden="true">🔊</span>
            <span>
              {isSpeaking ? 'Detener aviso educativo' : 'Escuchar aviso educativo'}
            </span>
          </button>
        </section>

        {/* Selector de país */}
        <section className={styles.countrySection}>
          <p className={styles.countryLabel}>Selecciona tu país:</p>
          <div className={styles.countryList} role="radiogroup" aria-label="Selecciona tu país">
            {COUNTRIES.map((country) => {
              const active = selectedCountry === country.code;
              return (
                <button
                  key={country.code}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSelectedCountry(country.code)}
                  className={`${styles.countryChip} ${active ? styles.countryChipActive : ''}`}
                >
                  <CountryFlag code={country.code} />
                  <span>{country.name}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* CTA + Disclaimer */}
        <footer className={styles.footer}>
          <button
            type="button"
            className={styles.ctaButton}
            onClick={handleStart}
          >
            <span>Empezar mi ruta</span>
            <span className={styles.ctaArrow} aria-hidden="true">→</span>
          </button>

          <p className={styles.disclaimer}>
            💡 Al continuar aceptas el uso educativo. No aprueba ni otorga
            créditos automáticos.
          </p>
        </footer>
      </div>
    </main>
  );
}