'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import styles from './page.module.css';

type ToolId = 'calculator' | 'salary' | 'checklist' | 'directory' | null;

const CHECKLIST_STORAGE_KEY = 'enlace_femenino_credit_checklist_v1';
const POINTS_STORAGE_KEY = 'enlace_femenino_tool_points_v1';

const CREDIT_ITEMS = [
  'Documento de identidad vigente',
  'Mínimo 6 meses de operación del negocio',
  'Registro de ventas o cuaderno de caja',
  '2 referencias comerciales o personales',
];

export default function ToolsPage() {
  const router = useRouter();
  const [isOffline, setIsOffline] = useState(true);
  const [activeTool, setActiveTool] = useState<ToolId>(null);

  // Calculadora rápida
  const [income, setIncome] = useState('450000');
  const [expenses, setExpenses] = useState('280000');
  const [calcAwarded, setCalcAwarded] = useState(false);

  // Mi sueldo de dueña
  const [profit, setProfit] = useState('170000');
  const [inventoryReservePct, setInventoryReservePct] = useState(40);

  // Checklist de requisitos
  const [checkedItems, setCheckedItems] = useState<string[]>([
    'Documento de identidad vigente',
  ]);
  const [points, setPoints] = useState(250);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedChecklist = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (savedChecklist) {
        const parsed = JSON.parse(savedChecklist) as string[];
        if (Array.isArray(parsed)) setCheckedItems(parsed);
      }
      const savedPoints = window.localStorage.getItem(POINTS_STORAGE_KEY);
      if (savedPoints) {
        const parsedPts = Number(savedPoints);
        if (!Number.isNaN(parsedPts) && parsedPts >= 250) setPoints(parsedPts);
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
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedItems));
      window.localStorage.setItem(POINTS_STORAGE_KEY, String(points));
    } catch {
      // Ignorar errores de cuota
    }
  }, [checkedItems, points, hydrated]);

  const incomeNum = Number(income) || 0;
  const expensesNum = Number(expenses) || 0;
  const netBalance = incomeNum - expensesNum;

  const profitNum = Number(profit) || 0;
  const inventoryAmount = Math.round((profitNum * inventoryReservePct) / 100);
  const suggestedSalary = Math.max(0, profitNum - inventoryAmount);

  const toggleChecklistItem = (item: string) => {
    setCheckedItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleOpenCalculator = () => {
    setActiveTool('calculator');
    if (!calcAwarded) {
      setCalcAwarded(true);
      setPoints((prev) => prev + 10);
    }
  };

  const formatCOP = (value: number) =>
    new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(value);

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
            <p className={styles.brandSub}>Herramientas de mi Negocio</p>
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
              <p className={styles.profileStats}>🔥 4 días · 🏅 {points} pts</p>
            </div>
          </div>
        </header>

        <div className={styles.infoStrip}>
          <span>💡 Todas las herramientas funcionan sin internet</span>
          <span aria-hidden="true">☁️</span>
        </div>

        <section className={styles.grid} aria-label="Herramientas disponibles">
          <button
            type="button"
            className={`${styles.toolCard} ${styles.toolGreen}`}
            onClick={handleOpenCalculator}
          >
            <div className={styles.toolVisualGreen}>
              <svg viewBox="0 0 120 84" className={styles.toolSvg} aria-hidden="true">
                <rect x="44" y="8" width="54" height="58" rx="6" fill="#f7f5ee" stroke="#233029" strokeWidth="3" />
                <line x1="53" y1="22" x2="89" y2="22" stroke="#9fb0a6" strokeWidth="3" />
                <line x1="53" y1="33" x2="89" y2="33" stroke="#9fb0a6" strokeWidth="3" />
                <line x1="53" y1="44" x2="78" y2="44" stroke="#9fb0a6" strokeWidth="3" />
                <rect x="18" y="24" width="38" height="48" rx="6" fill="#3a4540" stroke="#1b221e" strokeWidth="3" />
                <rect x="24" y="30" width="26" height="11" rx="2" fill="#d9e7df" />
                <circle cx="28" cy="49" r="2.5" fill="#f5f5f2" />
                <circle cx="37" cy="49" r="2.5" fill="#f5f5f2" />
                <circle cx="46" cy="49" r="2.5" fill="#f5f5f2" />
                <circle cx="28" cy="58" r="2.5" fill="#f5f5f2" />
                <circle cx="37" cy="58" r="2.5" fill="#f5f5f2" />
                <rect x="43" y="55" width="7" height="11" rx="1.5" fill="#e59a3c" />
                <rect x="58" y="47" width="46" height="24" rx="4" fill="#63b587" stroke="#1f3b2c" strokeWidth="2.5" />
                <circle cx="81" cy="59" r="7" fill="#9bd6b2" stroke="#1f3b2c" strokeWidth="2" />
                <circle cx="66" cy="59" r="2.5" fill="#e5f5eb" />
                <circle cx="96" cy="59" r="2.5" fill="#e5f5eb" />
              </svg>
            </div>
            <h2 className={styles.toolTitle}>Calculadora rápida</h2>
            <p className={styles.toolDesc}>Ingresos vs. Gastos de la semana o cosecha</p>
            <span className={`${styles.toolTag} ${styles.tagGreen}`}>
              ¡Usa sin internet! · +10 pts
            </span>
          </button>

          <button
            type="button"
            className={`${styles.toolCard} ${styles.toolGold}`}
            onClick={() => setActiveTool('salary')}
          >
            <div className={styles.toolVisualGold}>
              <Image
                src="/images/tool-salary.jpg"
                alt="Mi sueldo de dueña"
                width={180}
                height={104}
                className={styles.toolImage}
                unoptimized
              />
            </div>
            <h2 className={styles.toolTitle}>Mi sueldo de dueña</h2>
            <p className={styles.toolDesc}>¿Cuánto puedo pagarme sin afectar inventario?</p>
            <span className={`${styles.toolTag} ${styles.tagGold}`}>
              Cálculo rápido · 3 min
            </span>
          </button>

          <button
            type="button"
            className={`${styles.toolCard} ${styles.toolPurple}`}
            onClick={() => setActiveTool('checklist')}
          >
            <div className={styles.toolVisualPurple}>
              <svg viewBox="0 0 120 84" className={styles.toolSvg} aria-hidden="true">
                <rect x="30" y="12" width="48" height="62" rx="6" fill="#ece5f3" stroke="#2d2238" strokeWidth="2.8" />
                <rect x="44" y="7" width="20" height="10" rx="3" fill="#b7b0c2" stroke="#2d2238" strokeWidth="2.5" />
                <rect x="38" y="25" width="8" height="8" rx="1.5" fill="#ffffff" stroke="#2d2238" strokeWidth="2" />
                <path d="M39.5 29l2 2 3.5-4.5" fill="none" stroke="#369369" strokeWidth="2.2" />
                <line x1="51" y1="29" x2="70" y2="29" stroke="#6c6278" strokeWidth="3" />
                <rect x="38" y="39" width="8" height="8" rx="1.5" fill="#ffffff" stroke="#2d2238" strokeWidth="2" />
                <path d="M39.5 43l2 2 3.5-4.5" fill="none" stroke="#369369" strokeWidth="2.2" />
                <line x1="51" y1="43" x2="70" y2="43" stroke="#6c6278" strokeWidth="3" />
                <rect x="38" y="53" width="8" height="8" rx="1.5" fill="#ffffff" stroke="#2d2238" strokeWidth="2" />
                <line x1="51" y1="57" x2="64" y2="57" stroke="#6c6278" strokeWidth="3" />
                <circle cx="80" cy="58" r="15" fill="#e7b844" stroke="#2d2238" strokeWidth="2.8" />
                <circle cx="80" cy="58" r="10.5" fill="none" stroke="#9e7416" strokeWidth="1.8" />
              </svg>
            </div>
            <h2 className={styles.toolTitle}>Requisitos de crédito</h2>
            <p className={styles.toolDesc}>Checklist marcable para prepararte</p>
            <span className={`${styles.toolTag} ${styles.tagPurple}`}>
              Guardado local ({checkedItems.length}/{CREDIT_ITEMS.length})
            </span>
          </button>

          <button
            type="button"
            className={`${styles.toolCard} ${styles.toolBlue}`}
            onClick={() => setActiveTool('directory')}
          >
            <div className={styles.toolVisualBlue}>
              <svg viewBox="0 0 120 84" className={styles.toolSvg} aria-hidden="true">
                <circle cx="72" cy="30" r="18" fill="#e8eff5" stroke="#243647" strokeWidth="2.8" />
                <line x1="72" y1="30" x2="72" y2="20" stroke="#243647" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="72" y1="30" x2="80" y2="34" stroke="#243647" strokeWidth="2.8" strokeLinecap="round" />
                <path
                  d="M27 36c0-6 6-10 13-8l6 12-5 5c3 7 8 12 15 15l5-5 12 6c2 7-2 13-8 13-19 0-34-15-34-34z"
                  fill="#87abc9"
                  stroke="#243647"
                  strokeWidth="2.8"
                />
                <circle cx="86" cy="55" r="14" fill="#46b96d" stroke="#ffffff" strokeWidth="3" />
                <path
                  d="M80 49c0-2 2-3 4-2l2 4-2 2c1 2 3 4 5 5l2-2 4 2c1 2-1 4-3 4-6 0-11-5-11-11z"
                  fill="#ffffff"
                />
              </svg>
            </div>
            <h2 className={styles.toolTitle}>Directorio IMF</h2>
            <p className={styles.toolDesc}>Teléfono, WhatsApp y horario de asesores</p>
            <span className={`${styles.toolTag} ${styles.tagBlue}`}>Contacto local</span>
          </button>
        </section>

        {activeTool && (
          <section className={styles.drawer} aria-live="polite">
            <div className={styles.drawerHeader}>
              <strong className={styles.drawerTitle}>
                {activeTool === 'calculator' && 'Calculadora rápida'}
                {activeTool === 'salary' && 'Mi sueldo de dueña'}
                {activeTool === 'checklist' && 'Requisitos de crédito'}
                {activeTool === 'directory' && 'Directorio IMF'}
              </strong>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setActiveTool(null)}
              >
                Cerrar
              </button>
            </div>

            {activeTool === 'calculator' && (
              <div className={styles.drawerBody}>
                <label className={styles.fieldLabel}>
                  Ingresos de la semana (COP)
                  <input
                    type="number"
                    className={styles.fieldInput}
                    value={income}
                    onChange={(e) => setIncome(e.target.value)}
                  />
                </label>
                <label className={styles.fieldLabel}>
                  Gastos / compras (COP)
                  <input
                    type="number"
                    className={styles.fieldInput}
                    value={expenses}
                    onChange={(e) => setExpenses(e.target.value)}
                  />
                </label>
                <p className={styles.resultLine}>
                  Balance neto: <strong>{formatCOP(netBalance)}</strong>
                </p>
              </div>
            )}

            {activeTool === 'salary' && (
              <div className={styles.drawerBody}>
                <label className={styles.fieldLabel}>
                  Utilidad disponible (COP)
                  <input
                    type="number"
                    className={styles.fieldInput}
                    value={profit}
                    onChange={(e) => setProfit(e.target.value)}
                  />
                </label>
                <label className={styles.fieldLabel}>
                  Reserva para inventario: {inventoryReservePct}% ({formatCOP(inventoryAmount)})
                  <input
                    type="range"
                    min={10}
                    max={80}
                    step={5}
                    value={inventoryReservePct}
                    onChange={(e) => setInventoryReservePct(Number(e.target.value))}
                  />
                </label>
                <p className={styles.resultLine}>
                  Sueldo sugerido para ti: <strong>{formatCOP(suggestedSalary)}</strong>
                </p>
              </div>
            )}

            {activeTool === 'checklist' && (
              <div className={styles.drawerBody}>
                {CREDIT_ITEMS.map((item) => (
                  <label key={item} className={styles.checkRow}>
                    <input
                      type="checkbox"
                      checked={checkedItems.includes(item)}
                      onChange={() => toggleChecklistItem(item)}
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            )}

            {activeTool === 'directory' && (
              <div className={styles.drawerBody}>
                <p className={styles.directoryItem}>
                  <strong>Fundación Mujer / IMF Aliada</strong>
                  <br />
                  Lun–Vie 8:00 a.m. – 5:00 p.m. · WhatsApp local disponible
                </p>
              </div>
            )}
          </section>
        )}

        <div className={styles.bottomActions}>
          <button
            type="button"
            className={styles.advisorCta}
            onClick={() => router.push('/assistant/chat')}
          >
            📞 Contactar asesora IMF (Atención directa)
          </button>
          <p className={styles.privacyNote}>
            💡 Tus cálculos y listas se guardan solo en tu teléfono de forma segura.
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
          <button type="button" className={`${styles.navBtn} ${styles.navActive}`}>
            <span className={styles.navPillActive}>🧰</span>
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
