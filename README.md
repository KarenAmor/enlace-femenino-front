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