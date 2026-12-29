# 🚀 Enlace Femenino — Frontend (Next.js + Arquitectura Hexagonal)

<div align="center">

[![Next JS](https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Redux](https://img.shields.io/badge/redux-%23593d88.svg?style=for-the-badge&logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)

**Versión:** 1.0.0 | **Next.js:** 16.0.7 | **React:** 19.2.1

</div>

---

## 📋 Descripción

Frontend del proyecto **Enlace Femenino** construido con Next.js 16 y React 19 bajo **Arquitectura Hexagonal (Ports & Adapters)** para separar la lógica de negocio de la interfaz y la infraestructura.

> Para la estrategia de ramas, commits y estándares de código del equipo, revisa [`docs/lineamientos-equipo.md`](./docs/lineamientos-equipo.md).

---

## 🏗️ Arquitectura y Flujo

Las dependencias apuntan hacia el núcleo (`core/domain/`):

```text
Usuario → app/ (Página) → Adapter IN (Controller/Service) → Use Case → Adapter OUT (Repository/HTTP) → API
```

---

## 🗂️ Estructura del Proyecto

```text
enlace-femenino-front/
├── docs/
│   └── lineamientos-equipo.md    # Estrategia de ramas, commits y estándares de código
├── src/
│   ├── app/                      # Rutas y páginas (Next.js App Router)
│   ├── core/
│   │   ├── domain/               # Entidades, puertos (interfaces) y casos de uso
│   │   └── infrastructure/       # Adaptadores (HTTP, repositorios, store)
│   ├── components/               # Componentes de UI reutilizables
│   └── store/                    # Estado global (Redux Toolkit)
├── .env.local                    # Variables de entorno locales (no subir a GitHub)
├── .gitignore
├── package.json
└── tsconfig.json
```

---

## 📦 Requisitos Previos

- **Node.js**: >= 20.x
- **npm**: >= 10.x
- Backend **Enlace Femenino (NestJS)** corriendo en local o desplegado

---

## ⚙️ Configuración Inicial

### 1. Clonar e instalar dependencias

```bash
git clone <repository-url>
cd enlace-femenino-front
npm install
```

### 2. Configurar Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

---

## 🚀 Cómo Ejecutar en Local

```bash
# Modo desarrollo
npm run dev
```

Abre `http://localhost:3000` (o el puerto que indique tu consola, si el backend ya ocupa el 3000).

---

## 📜 Comandos Disponibles

```bash
# Desarrollo
npm run dev

# Build de producción
npm run build

# Iniciar versión compilada
npm run start

# Linting
npm run lint
```

---

## 📄 Licencia y Equipo

**UNLICENSED** — Proyecto **Enlace Femenino**.