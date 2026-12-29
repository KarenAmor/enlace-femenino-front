# Estrategia de Branching y Lineamientos de Código — Asistente Virtual EFE

**Equipo:** Karen Moreno & Johana Africano  
**Repositorio Front:** `KarenAmor/enlace-femenino-front`  
**Ambiente:** Único (`main` → Deploy automático en Render)  
**Vigencia:** Sprint 8 días (29 de diciembre de 2026 – 8 de enero de 2027)

---

## 1. Estrategia de Branching

Al contar con **un solo ambiente en Render**, debemos mantener un flujo ágil y sin cuellos de botella durante estos 8 días.

### Ramas Principales y de Trabajo

| Rama | Propósito | Estabilidad | Deploy | Protección |
| :--- | :--- | :--- | :--- | :--- |
| `main` | Demo oficial y entregable en producción | Máxima (solo código probado) | Automático en **Render** | Requiere PR + revisión de la compañera |
| `feature/*` | Desarrollo de funcionalidades nuevas | En progreso | Local (`npm run dev`) | Ninguna |
| `fix/*` | Corrección de errores puntuales | En progreso | Local (`npm run dev`) | Ninguna |
| `docs/*` | Documentación, arquitectura y textos | En progreso | Sin deploy | Ninguna |

### Nomenclatura de Ramas

Formato:
```text
[tipo]/[descripcion-corta-kebab-case]
```

**Ejemplos válidos:**
- `feature/chat-interfaz-movil`
- `feature/guardrails-rag`
- `feature/modo-offline-pwa`
- `fix/error-font-render`
- `docs/arquitectura-hexagonal`

**Reglas rápidas:**
- Todo en minúsculas, separado por guiones (`-`), sin guiones bajos ni espacios.
- Sin prefijos de ticket complejos (basta una descripción clara).
- Eliminar la rama inmediatamente después de hacer merge a `main`.

### Flujo de Trabajo Diario

```text
main (Render) ──► feature/mi-tarea ──► PR + revisión rápida ──► merge a main ──► Deploy automático
```

1. **Actualizar `main` antes de empezar:**
   ```bash
   git checkout main
   git pull origin main
   ```

2. **Crear rama de trabajo:**
   ```bash
   git checkout -b feature/nombre-tarea
   ```

3. **Trabajar y hacer commits diarios:**
   ```bash
   git add .
   git commit -m "feat(chat): agregar botones de temas frecuentes"
   git push origin feature/nombre-tarea
   ```

4. **Probar localmente antes del PR:**
   ```bash
   npm run build
   ```
   *(Obligatorio para evitar que falle el build de Render por errores de TypeScript o `--webpack`).*

5. **Abrir Pull Request (PR) hacia `main`:**
   - La otra desarrolladora revisa en **menos de 2 horas**.
   - Una vez aprobado, se hace **merge a `main`** → Render despliega automáticamente.
   - Eliminar la rama `feature/*` ya integrada.

### Reglas para Evitar Conflictos

- **Nunca** hacer `push` directo a `main` ni `force push`.
- **Dividir por módulos/carpetas:** mientras una trabaja en `core/` o backend, la otra trabaja en `shared/components/` o `app/`.
- **Sincronizar una vez al día:** hacer `git pull origin main` y `git merge main` en tu rama antes de abrir PR si hubo cambios previos.
- **Si hay conflicto:** resolverlo localmente, probar `npm run build` y avisar por el grupo antes de hacer merge.

### Convención de Commits (Conventional Commits)

```text
<tipo>(<scope>): <descripción corta en minúsculas>
```

- `feat`: nueva funcionalidad (`feat(ui): agregar selector de tamaño de fuente`)
- `fix`: corrección de error (`fix(UserForm): renombrar instancia de UserClientService`)
- `docs`: documentación (`docs(readme): documentar arquitectura hexagonal`)
- `refactor`: mejora sin cambiar comportamiento (`refactor(rag): separar puerto de búsqueda`)
- `chore`: configuración o dependencias (`chore(build): usar webpack en next build`)

---

## 2. Lineamientos de Código

### Estándares Generales

- **Formateo (Prettier):** comillas simples, punto y coma, `printWidth: 100`, `tabWidth: 2`.
- **ESLint:** sin `console.log` en código final, sin variables sin usar (`no-unused-vars`), preferir `const`.
- **Idioma:** código (clases, variables, funciones, carpetas) en **inglés** o consistente dentro del mismo módulo; textos de interfaz, documentación y commits en **español**.
- **Build de Frontend:** mantener `"build": "next build --webpack"` en `package.json` para evitar el error de Turbopack con `next/font/google` en Render.

### Frontend — Next.js + Arquitectura Hexagonal

```text
src/ (o raíz según boilerplate)
├── core/
│   ├── domain/
│   │   ├── interfaces/      # Puertos (IChatGateway, IOfflineStorage, ISpeech)
│   │   ├── model/           # Entidades (Message, EducationalContent, AccessibilityConfig)
│   │   └── usecases/        # Casos de uso (SendQueryUseCase, GetOfflineCacheUseCase)
│   └── adapters/
│       ├── in/              # Controladores / hooks puente
│       └── out/             # Cliente HTTP REST, caché offline (IndexedDB)
├── app/                     # App Router (páginas y rutas)
├── shared/
│   ├── components/          # Componentes reutilizables ('use client' si usan hooks)
│   ├── hooks/               # Hooks personalizados
│   └── utils/               # Funciones puras
└── public/                  # Recursos estáticos
```

**Reglas clave:**
- Usar **Server Components** por defecto en `app/`; agregar `'use client'` solo cuando haya estado, eventos o hooks del navegador.
- Enfocarse en **web móvil ligera (PWA)** y baja conectividad: imágenes livianas, texto claro, botones grandes.
- **No integrar WhatsApp** en el núcleo (si se requiere a futuro, será un adaptador externo).

### Backend — NestJS + Arquitectura Hexagonal

```text
src/
├── adapter/
│   ├── in/http/             # Controllers REST
│   └── out/                 # Repositorios, adaptador RAG, proveedor LLM
├── domain/
│   └── src/
│       ├── interface/       # Puertos (IKnowledgeBasePort, ILlmPort, IMetricsPort)
│       ├── model/           # Entidades puras (Query, ImfConfig, AggregateMetric)
│       └── usecase/         # ResponderConsultaUseCase, DerivarAtencionHumanaUseCase
├── handler/                 # Orquestadores
├── model/                   # DTOs, mappers, excepciones
└── common/                  # Config, guards, logger
```

**Reglas clave del proyecto:**
- El dominio debe aplicar **guardrails**: solo orientación educativa basada en contenidos validados, **nunca** decisiones de crédito.
- Las métricas deben ser **agregadas y anonimizadas** (tema, sexo opcional, zona rural/urbana), sin guardar datos personales identificables.

### Nomenclatura Rápida

| Elemento | Convención | Ejemplo |
| :--- | :--- | :--- |
| Componentes React | PascalCase | `ChatBubble.tsx` |
| Hooks | camelCase + `use` | `useOfflineCache.ts` |
| Interfaces / Puertos | PascalCase + `I` | `IChatGateway.ts` |
| Casos de uso | Verbo + `UseCase` | `SendQueryUseCase.ts` |
| DTOs | Acción + `DTO` | `CreateQueryDTO.ts` |
| Variables y funciones | camelCase | `userClientService`, `sendMessage()` |
| Constantes | UPPER_SNAKE_CASE | `API_BASE_URL` |
| Booleanos | `is` / `has` / `should` | `isLoading`, `isOffline` |

### Checklist antes de cada Pull Request

- [ ] `npm run build` pasa sin errores de TypeScript.
- [ ] Sin `console.log` ni código muerto.
- [ ] Probado en vista móvil (pantalla pequeña).
- [ ] Descripción breve del PR indicando qué se agregó o corrigió.