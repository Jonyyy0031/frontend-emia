# Frontend - Gestor de Tareas React + TypeScript + Vite

Aplicación web desarrollada con React, TypeScript y TailwindCSS para gestionar tareas. Consume la API REST del backend para realizar operaciones CRUD sobre tareas.


## Requisitos Previos

- React 19+
- npm o yarn

## Instalación y Configuración

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Copia el archivo de ejemplo y edita con tus credenciales:

```bash
cp .env.example .env
```

Edita `.env`:

```env

VITE_API_URL=http://localhost:3000

```

## Ejecución

### Modo desarrollo (con hot-reload)

```bash
npm run dev
```

El servidor estará disponible en `http://localhost:5173`

### Ejecutar pruebas

```bash
npm run test
```

## Estructura del Proyecto

```
src/
├── components/          # Componentes React
│   ├── TaskForm.tsx    # Formulario para crear tareas
│   ├── TaskItem.tsx    # Componente de tarea individual
│   ├── TaskList.tsx    # Lista de tareas
│   └── __tests__/      # Pruebas de componentes
├── hooks/              # Custom hooks
│   ├── useTasks.ts     # Hook para gestión de tareas
│   └── __tests__/      # Pruebas de hooks
├── services/           # Servicios de API
│   ├── task.service.ts # Servicio para consumir API
│   └── __tests__/      # Pruebas de servicios
├── types/              # Definiciones de tipos TypeScript
│   └── task.types.ts   # Tipos de tareas
├── config/             # Configuración
│   └── api.config.ts   # Configuración de API
├── App.tsx             # Componente principal
├── main.tsx            # Punto de entrada
└── index.css           # Estilos globales
```

## Funcionalidades

- Listar todas las tareas
- Crear nuevas tareas
- Marcar tareas como completadas/incompletas
- Eliminar tareas
- Interfaz responsive
- Manejo de estados de carga y error
- Validación de formularios

## Decisiones Técnicas

### Arquitectura

- **Separación de responsabilidades**: La aplicación está organizada en capas claramente definidas (componentes, servicios, hooks) para facilitar el mantenimiento y las pruebas.

- **Custom Hooks**: Se utiliza el patrón de custom hooks (`useTasks`) para encapsular la lógica de negocio y el estado de las tareas, permitiendo su reutilización y facilitando las pruebas.

- **Service Layer**: Los servicios (`task.service.ts`) abstraen las llamadas HTTP, centralizando la lógica de comunicación con la API y facilitando cambios futuros.

### Estado y Manejo de Datos

- **Estado Local con Hooks**: Se usa `useState` y `useEffect` de React para el manejo de estado, suficiente para esta aplicación. En aplicaciones más grandes se consideraría Redux o Zustand.

- **Optimistic UI**: Se actualiza la UI inmediatamente después de operaciones exitosas para mejorar la experiencia de usuario.

### UI/UX

- **TailwindCSS**: Elegido por su utilidad para desarrollo rápido, tamaño pequeño en producción y facilidad de mantenimiento mediante clases utilitarias.

- **Estados de Carga y Error**: Se muestran indicadores visuales claros para estados de carga, error y lista vacía.


### Testing

- **Jest y React Testing Library**

- **Pruebas por Capas**

- **Testing de Integración**


## Linting

Ejecutar el linter:

```bash
npm run lint
```

## Notas

- Asegurarse de que el backend esté ejecutándose antes de iniciar el frontend.
