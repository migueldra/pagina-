# AURA DRIVE - Landing Page

Landing page moderna y responsive para AURA DRIVE, un difusor de aromas inteligente para vehículos.

## 🚀 Características

- **Next.js 14** con App Router
- **TypeScript** para type safety
- **Tailwind CSS** para estilos
- **Framer Motion** para animaciones
- **Prisma** para gestión de base de datos
- **Componentes UI** con Radix UI
- Diseño responsive y moderno
- Formulario de pedidos con validación
- Integración con API de órdenes

## 📋 Requisitos Previos

- Node.js 18+ 
- npm o yarn
- Base de datos (PostgreSQL recomendado)

## 🛠️ Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd nextjs_space
```

2. Instala las dependencias:
```bash
npm install
# o
yarn install
```

3. Configura las variables de entorno:
```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales:
```
DATABASE_URL="postgresql://usuario:password@localhost:5432/aura_drive"
NEXTAUTH_SECRET="tu-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

4. Configura la base de datos:
```bash
npx prisma generate
npx prisma migrate dev
```

5. Inicia el servidor de desarrollo:
```bash
npm run dev
# o
yarn dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📦 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter

## 🏗️ Estructura del Proyecto

```
nextjs_space/
├── app/                 # App Router de Next.js
│   ├── api/            # API routes
│   ├── globals.css     # Estilos globales
│   ├── layout.tsx      # Layout principal
│   └── page.tsx        # Página principal
├── components/         # Componentes React
│   ├── ui/            # Componentes UI reutilizables
│   └── landing-page.tsx
├── lib/               # Utilidades y helpers
├── prisma/            # Schema de Prisma
└── public/            # Archivos estáticos
```

## 🎨 Tecnologías Utilizadas

- **Next.js 14** - Framework React
- **React 18** - Biblioteca UI
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework CSS
- **Framer Motion** - Animaciones
- **Prisma** - ORM para base de datos
- **Radix UI** - Componentes accesibles
- **Lucide React** - Iconos

## 📝 Licencia

Este proyecto es privado y todos los derechos están reservados.

## 👤 Autor

Desarrollado para AURA DRIVE Colombia
