# 🚀 Boilerplate React + Next.js - Enlace Femenino

<div align="center">

[![Next JS](https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Redux](https://img.shields.io/badge/redux-%23593d88.svg?style=for-the-badge&logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)

**Versión:** 1.0.0 | **Next.js:** 16.0.7 | **React:** 19.2.1

</div>

---

## 📋 Tabla de Contenidos

- [Descripción del Proyecto](#-descripción-del-proyecto)
- [Arquitectura](#-arquitectura)
- [Estructura de Carpetas](#-estructura-de-carpetas)
- [Stack Tecnológico](#-stack-tecnológico)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación y Configuración](#-instalación-y-configuración)
- [Comandos Disponibles](#-comandos-disponibles)
- [Buenas Prácticas](#-buenas-prácticas)
- [Ejemplos de Código](#-ejemplos-de-código)
- [Testing](#-testing)
- [Deploy](#-deploy)
- [Soporte](#-soporte)

---

## 📖 Descripción del Proyecto

Este repositorio sirve como **boilerplate y guía** para todos los proyectos frontend desarrollados en **Enlace Femenino**. Está construido con Next.js 16 y React 19, implementando una **arquitectura hexagonal (Clean Architecture)** que garantiza:

- ✅ **Separación de responsabilidades** entre lógica de negocio e infraestructura
- ✅ **Escalabilidad y mantenibilidad** del código
- ✅ **Independencia de frameworks** en la capa de dominio
- ✅ **Facilidad para testing** mediante inyección de dependencias
- ✅ **Reutilización de código** a través de casos de uso

Este boilerplate está diseñado para aplicaciones web modernas que requieren:
- Server-Side Rendering (SSR)
- Gestión de estado global
- Integración con APIs externas
- Sistema de diseño consistente
- Testing automatizado

---

## 🏗️ Arquitectura

### Arquitectura Hexagonal (Ports & Adapters)

El proyecto implementa **Clean Architecture** separando el código en capas concéntricas donde las dependencias apuntan hacia el centro (dominio):

```
┌─────────────────────────────────────────────────────────────┐
│                     CAPA DE PRESENTACIÓN                    │
│  (App Router, Pages, Componentes UI, Redux Store)          │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │              CAPA DE APLICACIÓN                       │ │
│  │  (Controllers, API Routes, Use Cases Consumers)       │ │
│  │                                                       │ │
│  │  ┌─────────────────────────────────────────────────┐ │ │
│  │  │           CAPA DE DOMINIO (CORE)                │ │ │
│  │  │  ┌──────────────────────────────────────────┐   │ │ │
│  │  │  │  Interfaces (IUserRepository, etc)       │   │ │ │
│  │  │  └──────────────────────────────────────────┘   │ │ │
│  │  │  ┌──────────────────────────────────────────┐   │ │ │
│  │  │  │  Models (User, Product, etc)             │   │ │ │
│  │  │  └──────────────────────────────────────────┘   │ │ │
│  │  │  ┌──────────────────────────────────────────┐   │ │ │
│  │  │  │  Use Cases (GetUsersUseCase, etc)        │   │ │ │
│  │  │  └──────────────────────────────────────────┘   │ │ │
│  │  └─────────────────────────────────────────────────┘ │ │
│  │                                                       │ │
│  │  ┌─────────────────────────────────────────────────┐ │ │
│  │  │        CAPA DE INFRAESTRUCTURA (ADAPTERS)       │ │ │
│  │  │  - Adaptadores IN (Controllers)                 │ │ │
│  │  │  - Adaptadores OUT (Repositories, HTTP)         │ │ │
│  │  │  - Configuración (Axios, Logger)                │ │ │
│  │  └─────────────────────────────────────────────────┘ │ │
│  └───────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### Flujo de Datos

```
Usuario → Página/Componente → Controller/Service → Use Case → Repository → API Externa
                                                       ↓
                                                    Interfaces
                                                       ↓
                                                    Models
```

**Ejemplo práctico: Obtener lista de usuarios**

1. **Página** (`app/users/page.tsx`) → Llama al servicio
2. **Servicio** (`UserClientService`) → Ejecuta lógica de cliente
3. **Use Case** (`GetUsersUseCase`) → Contiene lógica de negocio
4. **Repository** (`UserRepository`) → Implementa `IUserRepository`
5. **HTTP Client** (`ExternalAPI`) → Realiza petición HTTP
6. **API Externa** → Retorna datos

---

## 📁 Estructura de Carpetas

```
boilerplate-react-nextjs-main/
│
├── 📂 .jest/                    # Configuración de Jest
│   └── setEnvVars.js           # Variables de entorno para tests
│
├── 📂 __tests__/               # Tests globales del proyecto
│   ├── config.spec.ts
│   └── logger.spec.ts
│
├── 📂 app/                     # 🎯 App Router (Next.js 13+)
│   ├── api/                    # API Routes (endpoints internos)
│   │   └── users/
│   │       └── route.ts        # GET/POST /api/users
│   ├── users/                  # Páginas de usuarios
│   │   ├── [id]/
│   │   │   └── page.tsx       # /users/:id
│   │   └── page.tsx           # /users
│   ├── layout.tsx             # Layout raíz
│   ├── page.tsx               # Página principal /
│   ├── page.module.css        # Estilos de página
│   └── favicon.ico
│
├── 📂 core/                    # 🎯 NÚCLEO DEL NEGOCIO
│   ├── 📂 domain/              # Lógica de negocio pura
│   │   ├── interfaces/         # Contratos (IUserRepository)
│   │   │   └── users/
│   │   │       └── IUserRepository.ts
│   │   ├── model/             # Entidades del dominio
│   │   │   └── users/
│   │   │       ├── User.ts
│   │   │       └── UserCommand.ts
│   │   └── usecases/          # Casos de uso
│   │       └── users/
│   │           ├── GetUsersUseCase.ts
│   │           ├── GetUserUseCase.ts
│   │           └── CreateUserUseCase.ts
│   │
│   └── 📂 adapters/            # Implementaciones de infraestructura
│       ├── config/            # Configuraciones
│       │   └── http/
│       │       ├── ExternalClient.ts  # Axios para APIs externas
│       │       ├── LocalClient.ts     # Axios para APIs internas
│       │       └── interceptorHelper.ts
│       ├── in/                # Adaptadores de entrada
│       │   └── controllers/
│       │       └── UserController.ts
│       └── out/               # Adaptadores de salida
│           ├── client/
│           │   └── UserClientService.ts
│           ├── http-client/
│           │   └── UserRepository.ts
│           └── local-storage/
│
├── 📂 redux/                   # Estado global
│   ├── slice/                 # Redux slices
│   │   ├── userSlice.ts
│   │   └── loadingSlice.ts
│   └── store/                 # Configuración del store
│       ├── store.ts           # Store con Redux Persist
│       ├── rootReducer.ts
│       ├── hooks.ts           # Hooks tipados
│       └── provider.tsx
│
├── 📂 shared/                  # Recursos compartidos
│   ├── components/            # Componentes reutilizables
│   │   ├── Badge/
│   │   ├── Button/
│   │   ├── IconComponent/
│   │   ├── InputField/
│   │   ├── Loader/
│   │   ├── Providers/         # Redux Provider
│   │   ├── TextComponent/
│   │   ├── UserComponent/
│   │   └── UsersList/
│   ├── constants/             # Constantes globales
│   ├── hooks/                 # Custom hooks
│   │   └── useWindowSize.tsx
│   └── utils/                 # Utilidades
│
├── 📂 theme/                   # Sistema de diseño
│   ├── fonts/                 # Fuentes personalizadas (CIBFontSans)
│   ├── icons/                 # Iconos (icomoon)
│   ├── variables/             # Variables CSS
│   │   ├── colors.css         # Paleta de colores
│   │   ├── shadows.css        # Sombras
│   │   ├── grid.css           # Sistema de grid
│   │   └── typographic.css    # Tipografía
│   ├── appFonts.ts           # Configuración de fuentes
│   └── globals.css           # Estilos globales
│
├── 📂 public/                  # Archivos estáticos
│   └── co/                    # Assets por locale
│
├── 📄 config.ts               # Configuración de variables de entorno
├── 📄 logger.ts               # Logger (Pino)
├── 📄 .env.example            # Ejemplo de variables de entorno
├── 📄 package.json            # Dependencias y scripts
├── 📄 tsconfig.json           # Configuración TypeScript
├── 📄 jest.config.mjs         # Configuración de Jest
├── 📄 next.config.js          # Configuración de Next.js
└── 📄 eslint.config.mjs       # Configuración de ESLint
```

### 📌 Propósito de cada carpeta

#### `core/` - El corazón del negocio
- **`domain/interfaces/`**: Define contratos que los adaptadores deben implementar. Permite cambiar tecnologías sin afectar la lógica de negocio.
- **`domain/model/`**: Entidades del dominio (User, Product, etc.). Modelos puros sin dependencias externas.
- **`domain/usecases/`**: Lógica de negocio encapsulada. Reciben dependencias via constructor (Dependency Injection).
- **`adapters/in/`**: Punto de entrada al sistema (Controllers que reciben peticiones).
- **`adapters/out/`**: Punto de salida (Repositories que consumen APIs externas, localStorage, etc.).
- **`adapters/config/`**: Configuración de herramientas (Axios, interceptors).

#### `app/` - Capa de presentación (App Router)
- Páginas y rutas del sitio
- API Routes internas (`/api/...`)
- Server Components por defecto
- Layouts compartidos

#### `redux/` - Gestión de estado
- Slices para diferentes dominios (user, loading, theme)
- Store configurado con Redux Persist (persistencia automática)
- Hooks tipados para TypeScript

#### `shared/` - Componentes y utilidades reutilizables
- Componentes UI genéricos
- Custom hooks
- Constantes y helpers

#### `theme/` - Sistema de diseño
- Variables CSS (colores, tipografía, sombras)
- Fuentes personalizadas
- Iconos SVG (icomoon)

---

## 🛠️ Stack Tecnológico

### Core
- **Next.js 16.0.7** - Framework React con SSR/SSG
- **React 19.2.1** - Biblioteca UI
- **TypeScript 5.9.3** - Tipado estático

### Estado y Datos
- **Redux Toolkit 2.11.0** - Gestión de estado
- **Redux Persist 6.0.0** - Persistencia de estado
- **Redux Persist Transform Encrypt 5.1.1** - Encriptación de datos sensibles
- **Axios 1.13.2** - Cliente HTTP

### UI y Formularios
- **React Hook Form 7.68.0** - Gestión de formularios
- **Yup 1.7.1** - Validación de esquemas
- **React Icomoon 2.6.1** - Iconos SVG

### Testing
- **Jest 30.2.0** - Framework de testing
- **Testing Library 16.3.0** - Testing de componentes React
- **Jest JUnit 16.0.0** - Reportes para CI/CD

### Herramientas de Desarrollo
- **ESLint 9** - Linter de código
- **Prettier** - Formateador de código
- **Pino 10.1.0** - Logger de alto rendimiento
- **Turbopack** - Build tool (incluido en Next.js)

---

## ✅ Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js 20 o superior** (LTS recomendado)
  ```bash
  node --version  # v20.x.x o superior
  ```

- **npm 10 o superior**
  ```bash
  npm --version  # v10.x.x o superior
  ```

- **Git**
  ```bash
  git --version
  ```

### Recomendaciones adicionales

- Editor de código: **Visual Studio Code**
- Extensiones recomendadas:
  - ESLint
  - Prettier - Code formatter
  - TypeScript and JavaScript Language Features
  - Jest Runner

---

## 🚀 Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd boilerplate-react-nextjs-main
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto basándote en `.env.example`:

```bash
cp .env.example .env.local
```

Edita `.env.local` con tus valores:

```env
# Server environment variables (solo accesibles en servidor)
API_URL=https://jsonplaceholder.typicode.com
STORE_SECRET_KEY=tu-clave-secreta-para-encriptar-store
LOCALE=co

# Client environment variables (expuestas al navegador)
NEXT_PUBLIC_API_URL=https://jsonplaceholder.typicode.com
NEXT_PUBLIC_STORE_SECRET_KEY=tu-clave-secreta-para-encriptar-store
NEXT_PUBLIC_LOCALE=co
NEXT_PUBLIC_BASE_URL=http://localhost:3000/api
```

⚠️ **Importante**: 
- Las variables con prefijo `NEXT_PUBLIC_` son accesibles en el cliente
- Las variables sin prefijo solo están disponibles en el servidor
- Nunca expongas claves secretas sin el prefijo `NEXT_PUBLIC_`

### 4. Ejecutar en desarrollo

```bash
npm run start:dev
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000)

---

## ⚙️ Comandos Disponibles

### Desarrollo

```bash
npm run start:dev        # Inicia servidor de desarrollo (puerto 3000)
npm run start:prod       # Build + Start en modo producción
```

### Build

```bash
npm run build           # Genera build de producción optimizado
npm run start           # Inicia servidor de producción (requiere build previo)
npm run build:open-next # Build para despliegue en AWS con OpenNext
```

### Testing

```bash
npm run test            # Ejecuta todos los tests
npm run test:watch      # Modo watch con cobertura
npm run test:cov        # Ejecuta tests con reporte de cobertura
```

Los reportes de cobertura se generan en:
- `coverage/cobertura-coverage.xml` (formato Cobertura)
- `coverage/lcov.info` (formato LCOV)
- `coverage/report.xml` (formato JUnit para CI)

### Linting

```bash
npm run lint            # Verifica errores de código (max 0 warnings)
npm run lint:fix        # Corrige automáticamente errores de linting
```

---

## 📚 Buenas Prácticas

### 1. Estructura de Componentes

#### Componentes de Presentación (Shared)

```typescript
// shared/components/MyComponent/index.tsx
'use client'; // ⚠️ Obligatorio en todos los componentes compartidos

import { memo } from 'react';
import styles from './MyComponent.module.css';

interface MyComponentProps {
  title: string;
  onClick?: () => void;
}

function Component({ title, onClick }: MyComponentProps) {
  return (
    <div className={styles.container} onClick={onClick}>
      {title}
    </div>
  );
}

export const MyComponent = memo(Component);
```

#### Páginas (App Router)

```typescript
// app/my-page/page.tsx
// Server Component por defecto (no necesita 'use client')

import styles from './page.module.css';

export default async function MyPage() {
  // Fetch data directamente en el componente
  const data = await fetchData();
  
  return (
    <main className={styles.main}>
      <h1>My Page</h1>
      {/* contenido */}
    </main>
  );
}
```

### 2. Nomenclatura

#### Archivos y Carpetas
- **Componentes**: PascalCase → `UserComponent.tsx`, `ButtonComponent.tsx`
- **Hooks**: camelCase con prefijo "use" → `useWindowSize.tsx`
- **Utilidades**: camelCase → `formatDate.ts`, `apiHelper.ts`
- **Carpetas**: lowercase o kebab-case → `components/`, `use-cases/`
- **CSS Modules**: PascalCase + `.module.css` → `UserComponent.module.css`
- **Tests**: mismo nombre + `.spec.ts` → `UserComponent.spec.tsx`

#### Variables y Funciones
- **Variables**: camelCase → `userData`, `isLoading`
- **Constantes**: UPPER_SNAKE_CASE → `API_URL`, `MAX_RETRY`
- **Funciones**: camelCase → `getUserById()`, `handleClick()`
- **Interfaces**: PascalCase con "I" → `IUserRepository`, `IButtonProps`
- **Types**: PascalCase → `User`, `ButtonVariant`

### 3. Arquitectura Hexagonal - Reglas de Oro

#### ✅ Lo que SÍ debes hacer:

1. **Lógica de negocio en UseCases**
   ```typescript
   // ✅ CORRECTO: core/domain/usecases/users/GetUsersUseCase.ts
   class GetUsersUseCase {
     constructor(private repository: IUserRepository) {}
     
     async apply(command: UserFilterCommand): Promise<User[]> {
       // Lógica de negocio aquí
       const users = await this.repository.getUsers(command.filters);
       // Transformaciones, validaciones, reglas de negocio
       return users;
     }
   }
   ```

2. **Interfaces en el dominio, implementaciones en adapters**
   ```typescript
   // ✅ CORRECTO: core/domain/interfaces/users/IUserRepository.ts
   interface IUserRepository {
     getUsers(filters: object): Promise<User[]>;
   }
   
   // ✅ CORRECTO: core/adapters/out/http-client/UserRepository.ts
   class UserRepository implements IUserRepository {
     async getUsers(filters: object): Promise<User[]> {
       // Implementación con Axios
     }
   }
   ```

3. **Inyección de dependencias en constructores**
   ```typescript
   // ✅ CORRECTO
   const userRepository = new UserRepository();
   const getUsersUseCase = new GetUsersUseCase(userRepository);
   ```

#### ❌ Lo que NO debes hacer:

```typescript
// ❌ INCORRECTO: Lógica de negocio en componentes
export default function UsersPage() {
  const [users, setUsers] = useState([]);
  
  useEffect(() => {
    // ❌ Llamada directa a API desde componente
    fetch('/api/users')
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);
}

// ❌ INCORRECTO: UseCase depende de tecnología específica
class GetUsersUseCase {
  async apply() {
    // ❌ Axios directamente en UseCase
    const response = await axios.get('/users');
    return response.data;
  }
}
```

### 4. Testing

#### Tests co-localizados
Los tests deben estar en la misma carpeta que el código que prueban:

```
shared/components/Button/
  ├── index.tsx
  ├── Button.module.css
  └── Button.spec.tsx  ← Test aquí
```

#### Ejemplo de test

```typescript
// Button.spec.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { ButtonComponent } from './index';

describe('ButtonComponent', () => {
  it('should render with children', () => {
    render(<ButtonComponent>Click me</ButtonComponent>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('should call onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<ButtonComponent onClick={handleClick}>Click</ButtonComponent>);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should show loader when isLoading is true', () => {
    render(<ButtonComponent isLoading>Click</ButtonComponent>);
    expect(screen.getByTestId('loader-button')).toBeInTheDocument();
  });
});
```

### 5. Estado Global (Redux)

#### Crear un nuevo slice

```typescript
// redux/slice/productSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IRootState } from '../store/rootReducer';

export interface IProductState {
  products: Product[];
  loading: boolean;
}

const initialState: IProductState = {
  products: [],
  loading: false,
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

// Selector
export const productsSelector = (state: IRootState) => state.product.products;

export const { setProducts, setLoading } = productSlice.actions;
export const productReducer = productSlice.reducer;
```

#### Agregar al rootReducer

```typescript
// redux/store/rootReducer.ts
import { productReducer } from '../slice/productSlice';

export const rootReducer = {
  user: userReducer,
  product: productReducer, // ← Agregar aquí
  loading: loadingReducer,
};
```

#### Uso en componentes

```typescript
'use client';

import { useAppSelector, useAppDispatch } from '@/redux/store/hooks';
import { productsSelector, setProducts } from '@/redux/slice/productSlice';

export function ProductList() {
  const dispatch = useAppDispatch();
  const products = useAppSelector(productsSelector);
  
  const loadProducts = async () => {
    const data = await fetchProducts();
    dispatch(setProducts(data));
  };
  
  return <div>{/* render products */}</div>;
}
```

### 6. Logging

Utiliza el logger de Pino para trazabilidad:

```typescript
import { logger } from '@/logger';

// Niveles: info, warn, error, debug
logger.info({ userId: '123' }, 'User logged in successfully');
logger.error({ error, context: 'UserService' }, 'Failed to fetch user');
logger.warn({ threshold: 100 }, 'Approaching rate limit');
```

### 7. Configuración de Variables de Entorno

```typescript
// config.ts ya maneja esto automáticamente
import { sanitizedConfig } from '@/config';

const apiUrl = sanitizedConfig.API_URL;
const locale = sanitizedConfig.LOCALE;
```

---

## 💡 Ejemplos de Código

### Ejemplo 1: Crear una nueva página

```typescript
// app/products/page.tsx
import styles from './page.module.css';
import { ProductClientService } from '@/core/adapters/out/client/ProductClientService';

async function loadProducts() {
  const productService = new ProductClientService();
  return await productService.getProducts();
}

export default async function ProductsPage() {
  const products = await loadProducts();
  
  return (
    <main className={styles.main} aria-label="products-page">
      <h1>Products</h1>
      <div className={styles.grid}>
        {products.map(product => (
          <div key={product.id}>{product.name}</div>
        ))}
      </div>
    </main>
  );
}
```

### Ejemplo 2: Crear una ruta API

```typescript
// app/api/products/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { ProductController } from '@/core/adapters/in/controllers/ProductController';
import { logger } from '@/logger';

const productController = new ProductController();

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const category = searchParams.get('category');
  
  logger.info(
    { method: 'GET', path: '/api/products', category }, 
    '[API Route] GET /api/products'
  );

  try {
    const products = await productController.getProducts({ category });
    return NextResponse.json(products, { status: 200 });
  } catch (error) {
    logger.error({ error }, '[API Route] Error in GET /api/products');
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const product = await productController.createProduct(body);
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    );
  }
}
```

### Ejemplo 3: Implementar nueva entidad (Product)

#### 1. Crear modelo

```typescript
// core/domain/model/products/Product.ts
export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
};

// core/domain/model/products/ProductCommand.ts
export type ProductFilterCommand = {
  filters: {
    category?: string;
    minPrice?: number;
  };
};

export type ProductIDCommand = {
  id: string;
};
```

#### 2. Crear interfaz

```typescript
// core/domain/interfaces/products/IProductRepository.ts
import { Product } from '@/core/domain/model/products/Product';

export interface IProductRepository {
  getProducts(filters: object): Promise<Product[]>;
  getProductByID(id: string): Promise<Product | null>;
  createProduct(product: Product): Promise<Product>;
}
```

#### 3. Crear UseCase

```typescript
// core/domain/usecases/products/GetProductsUseCase.ts
import { Product } from '@/core/domain/model/products/Product';
import { IProductRepository } from '@/core/domain/interfaces/products/IProductRepository';
import { ProductFilterCommand } from '@/core/domain/model/products/ProductCommand';

export class GetProductsUseCase {
  constructor(private productRepository: IProductRepository) {}

  async apply(command: ProductFilterCommand): Promise<Product[]> {
    const { filters } = command;
    const products = await this.productRepository.getProducts(filters);
    
    // Aquí puedes agregar lógica de negocio
    // Por ejemplo: filtrar, ordenar, aplicar reglas
    
    return products;
  }
}
```

#### 4. Implementar Repository

```typescript
// core/adapters/out/http-client/ProductRepository.ts
import { AxiosResponse } from 'axios';
import { ExternalAPI } from '../../config/http/ExternalClient';
import { IProductRepository } from '@/core/domain/interfaces/products/IProductRepository';
import { Product } from '@/core/domain/model/products/Product';
import { logger } from '@/logger';

export class ProductRepository implements IProductRepository {
  async getProducts(filters: object): Promise<Product[]> {
    logger.info({ filters }, '[ProductRepository] Fetching products');
    
    try {
      const response: AxiosResponse<Product[]> = await ExternalAPI.get('/products');
      return response.data;
    } catch (error) {
      logger.error({ error }, '[ProductRepository] Error fetching products');
      throw new Error(`Failed to fetch products: ${error}`);
    }
  }

  async getProductByID(id: string): Promise<Product | null> {
    const response = await ExternalAPI.get(`/products/${id}`);
    return response.data;
  }

  async createProduct(product: Product): Promise<Product> {
    const response = await ExternalAPI.post('/products', product);
    return response.data;
  }
}
```

#### 5. Crear Controller

```typescript
// core/adapters/in/controllers/ProductController.ts
import { GetProductsUseCase } from '@/core/domain/usecases/products/GetProductsUseCase';
import { ProductRepository } from '@/core/adapters/out/http-client/ProductRepository';
import { Product } from '@/core/domain/model/products/Product';
import { logger } from '@/logger';

export class ProductController {
  private productRepository: ProductRepository;
  private getProductsUseCase: GetProductsUseCase;

  constructor() {
    this.productRepository = new ProductRepository();
    this.getProductsUseCase = new GetProductsUseCase(this.productRepository);
  }

  async getProducts(filters: object): Promise<Product[]> {
    logger.info({ filters }, '[ProductController] Executing GetProductsUseCase');
    const command = { filters };
    return await this.getProductsUseCase.apply(command);
  }
}
```

### Ejemplo 4: Crear componente con formulario

```typescript
// shared/components/ProductForm/index.tsx
'use client';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { ButtonComponent } from '../Button';
import { InputField } from '../InputField';
import styles from './ProductForm.module.css';

const schema = yup.object({
  name: yup.string().required('El nombre es requerido'),
  price: yup.number()
    .required('El precio es requerido')
    .positive('El precio debe ser positivo'),
  category: yup.string().required('La categoría es requerida'),
});

type FormData = {
  name: string;
  price: number;
  category: string;
};

interface ProductFormProps {
  onSubmit: (data: FormData) => void;
}

export function ProductForm({ onSubmit }: ProductFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <InputField
        label="Nombre del producto"
        type="text"
        error={errors.name?.message}
        {...register('name')}
      />
      
      <InputField
        label="Precio"
        type="number"
        error={errors.price?.message}
        {...register('price')}
      />
      
      <InputField
        label="Categoría"
        type="text"
        error={errors.category?.message}
        {...register('category')}
      />
      
      <ButtonComponent
        type="primary"
        isLoading={isSubmitting}
        disabled={isSubmitting}
      >
        Crear Producto
      </ButtonComponent>
    </form>
  );
}
```

---

## 🧪 Testing

### Estrategia de Testing

El proyecto utiliza **Jest** con **Testing Library** para garantizar la calidad del código.

#### Principios:
1. **Co-localización**: Los tests están junto al código que prueban
2. **Cobertura mínima recomendada**: 80%
3. **Tests unitarios**: Para lógica de negocio (UseCases, utilities)
4. **Tests de integración**: Para componentes con interacción
5. **Mocks**: Para dependencias externas (APIs, localStorage)

### Ejecutar tests

```bash
# Todos los tests
npm run test

# Modo watch
npm run test:watch

# Con cobertura
npm run test:cov
```

### Ejemplo de test de UseCase

```typescript
// core/domain/usecases/users/GetUsersUseCase.spec.ts
import { GetUsersUseCase } from './GetUsersUseCase';
import { IUserRepository } from '@/core/domain/interfaces/users/IUserRepository';

describe('GetUsersUseCase', () => {
  let useCase: GetUsersUseCase;
  let mockRepository: jest.Mocked<IUserRepository>;

  beforeEach(() => {
    mockRepository = {
      getUsers: jest.fn(),
      getUserByID: jest.fn(),
      createUser: jest.fn(),
    };
    useCase = new GetUsersUseCase(mockRepository);
  });

  it('should call repository with correct filters', async () => {
    const filters = { name: 'John' };
    const mockUsers = [{ id: '1', name: 'John', email: 'john@test.com' }];
    mockRepository.getUsers.mockResolvedValue(mockUsers);

    const result = await useCase.apply({ filters });

    expect(mockRepository.getUsers).toHaveBeenCalledWith(filters);
    expect(result).toEqual(mockUsers);
  });
});
```

### Ejemplo de test de componente

```typescript
// shared/components/UserComponent/UserComponent.spec.tsx
import { render, screen } from '@testing-library/react';
import { UserComponent } from './index';

describe('UserComponent', () => {
  const mockUser = {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com'
  };

  it('should render user information', () => {
    render(<UserComponent user={mockUser} />);
    
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('john@example.com')).toBeInTheDocument();
  });

  it('should render placeholder when no user', () => {
    render(<UserComponent user={null} />);
    expect(screen.getByText(/no user/i)).toBeInTheDocument();
  });
});
```

---

## 🚢 Deploy

### Vercel (Recomendado)

1. **Conectar repositorio**
   - Ingresa a [vercel.com](https://vercel.com)
   - Importa tu repositorio
   - Vercel detectará automáticamente Next.js

2. **Configurar variables de entorno**
   - En el dashboard de Vercel → Settings → Environment Variables
   - Agrega las variables de `.env.example`

3. **Deploy**
   - Cada push a `main` desplegará automáticamente
   - Preview deployments para PRs

### AWS (con OpenNext)

```bash
# 1. Instalar OpenNext
npm install --save-dev @opennextjs/aws

# 2. Build
npm run build:open-next

# 3. Deploy usando CDK o Terraform
# Sigue la documentación de OpenNext
```

### Docker

```dockerfile
# Dockerfile
FROM node:20-alpine AS base

# Dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Builder
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Runner
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
CMD ["node", "server.js"]
```

```bash
# Build
docker build -t my-nextjs-app .

# Run
docker run -p 3000:3000 -e API_URL=https://api.example.com my-nextjs-app
```

---

## 🎨 Sistema de Diseño

### Paleta de Colores

El proyecto incluye un sistema de colores completo con 9 tonalidades por color:

#### Primary (Verde - Brand)
```css
--primary-900: #006600  /* Más oscuro */
--primary-500: #b0f2ae
--primary-100: #f2fdf1  /* Más claro */
```

#### Secondary A (Teal)
```css
--secondary-a-900: #233c33
--secondary-a-500: #00825a
--secondary-a-100: #c8e2da
```

#### Secondary B (Azul - Info)
```css
--secondary-b-900: #27587d
--secondary-b-500: #99d1fc
--secondary-b-100: #ebf6fe
```

#### Grayscale
```css
--black-enlace-femenino: #2c2a29
--gray-900: #333333
--gray-500: #969696
--gray-0: #ffffff
```

#### Estados
```css
--success-500: #0e8763  /* Verde éxito */
--warn-500: #f0ce3a     /* Amarillo advertencia */
--error-500: #ed0000    /* Rojo error */
```

### Uso de colores

```css
/* En tus CSS Modules */
.button {
  background-color: var(--primary-500);
  color: var(--gray-0);
}

.alert {
  border: 1px solid var(--error-300);
  background-color: var(--error-100);
}
```

### Componentes UI Disponibles

- **ButtonComponent**: Botones con variantes (primary, secondary, tertiary, link)
- **InputField**: Inputs con validación integrada
- **TextComponent**: Componente tipográfico (h1-h6, body, display)
- **IconComponent**: Iconos SVG escalables
- **Loader**: Indicador de carga
- **Badge**: Etiquetas y badges
- **UserComponent**: Card de usuario
- **UsersList**: Lista de usuarios con paginación

---

## 📖 Recursos Adicionales

### Documentación Oficial

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Testing Library](https://testing-library.com/react)

### Patrones de Arquitectura

- [Clean Architecture - Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Hexagonal Architecture - Alistair Cockburn](https://alistair.cockburn.us/hexagonal-architecture/)
- [Ports and Adapters Pattern](https://herbertograca.com/2017/09/14/ports-adapters-architecture/)

### Herramientas útiles

- [Can I Use](https://caniuse.com/) - Compatibilidad de navegadores
- [Bundle Analyzer](https://www.npmjs.com/package/@next/bundle-analyzer) - Analizar tamaño del bundle
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - Auditoría de performance

---

## 🔧 Troubleshooting

### Problema: Error al instalar dependencias

```bash
# Limpiar caché y reinstalar
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Problema: Puerto 3000 ocupado

```bash
# Cambiar puerto
npm run start:dev -- -p 3001

# O matar proceso en puerto 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Problema: Variables de entorno no se cargan

- Verifica que el archivo se llame `.env.local` (no `.env`)
- Reinicia el servidor de desarrollo
- Las variables `NEXT_PUBLIC_*` deben ser reconstruidas

---

## 🤝 Contribución

### Proceso de contribución

1. **Crea una rama** desde `main`
   ```bash
   git checkout -b feature/nueva-funcionalidad
   ```

2. **Desarrolla** siguiendo las buenas prácticas

3. **Ejecuta tests**
   ```bash
   npm run test
   npm run lint
   ```

4. **Commit** con mensajes descriptivos
   ```bash
   git commit -m "feat: agregar funcionalidad X"
   ```

5. **Push y crea Pull Request**
   ```bash
   git push origin feature/nueva-funcionalidad
   ```

### Convención de commits

Seguimos [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` Nueva funcionalidad
- `fix:` Corrección de bug
- `docs:` Cambios en documentación
- `style:` Formato de código
- `refactor:` Refactorización
- `test:` Agregar o modificar tests
- `chore:` Tareas de mantenimiento

---

## 📄 Licencia

Este software es propiedad exclusiva de **Enlace Femenino**. Todos los derechos reservados.

El uso, copia, modificación o distribución de este software está restringido únicamente al personal autorizado de Enlace Femenino.

---

## 👥 Soporte

**Desarrollado y mantenido por:**

- **Equipo**: Enlace Femenino Development Team
- **Contacto**: Enlace Femenino Support
- **Empresa**: Enlace Femenino

Para reportar problemas o solicitar nuevas funcionalidades, contacta al equipo de desarrollo de Enlace Femenino.

---

<div align="center">

**🎉 ¡Gracias por usar el boilerplate de Enlace Femenino! 🎉**

Hecho con ❤️ por el equipo de Enlace Femenino

</div>
