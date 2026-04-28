# Scaffolding: React Native + Expo + TypeScript
### Arquitectura Multicapa · DSD-2303

> **¿Cuándo usar este enfoque?**  
> Aplicaciones móviles (iOS y Android) que consumen una API REST externa (Django, FastAPI, Express, NestJS, Spring Boot). Expo simplifica el ciclo de desarrollo eliminando la necesidad de Xcode o Android Studio para el desarrollo diario. La arquitectura multicapa separa claramente las responsabilidades: datos, lógica y presentación.

---

## Diferencia clave vs. otros enfoques frontend

| | React Native + Expo (este scaffolding) | React + Vite | Next.js |
|---|---|---|---|
| Plataforma | iOS / Android / Web | Web (navegador) | Web (SSR/SPA) |
| Routing | Expo Router (file-based) | React Router v7 | App Router (file-based) |
| Estado global | Zustand | Zustand | Zustand / Redux |
| Fetch / caché | TanStack Query | TanStack Query | fetch nativo / React Cache |
| Estilos | StyleSheet / NativeWind | Tailwind CSS | Tailwind CSS |
| Ideal para | Apps móviles que consumen API REST | SPA web | SEO, full-stack, SSR |

---

## Stack

**Dependencias de producción:**

| Librería | Versión | Propósito |
|---|---|---|
| expo | ~53.x | Plataforma: SDK nativo, CLI, EAS |
| expo-router | ~4.x | Routing file-based (igual que Next.js App Router) |
| react-native | 0.79.x | Framework de UI nativo |
| axios | 1.x | Cliente HTTP con interceptores |
| @tanstack/react-query | 5.x | Caché y sincronización de server state |
| zustand | 5.x | Estado global del cliente (auth, UI) |
| react-hook-form | 7.x | Manejo de formularios con validación |
| zod | 3.x | Esquemas de validación en runtime |
| @hookform/resolvers | 3.x | Puente entre React Hook Form y Zod |
| expo-secure-store | ~14.x | Almacenamiento seguro del token JWT (reemplaza localStorage) |
| nativewind | 4.x | Tailwind CSS para React Native |

**Dependencias de desarrollo:**

| Librería | Propósito |
|---|---|
| typescript | Compilador TypeScript |
| tailwindcss | Motor de Tailwind (requerido por NativeWind) |
| @types/react | Tipos para React |
| babel-preset-expo | Preset de Babel requerido por Metro para transpilar el código |
| babel-plugin-module-resolver | Soporte para alias de importación `@/` |

---

## Estructura de Carpetas

```
mi_proyecto/
├── app/                                  ← Generado por Expo: rutas file-based (Expo Router)
│   ├── _layout.tsx                       ← Layout raíz: proveedores globales (Stack navigator)
│   ├── index.tsx                         ← Ruta raíz: redirige a /users
│   │
│   └── (main)/                           ← Route Group: rutas con navbar/tab bar
│       ├── _layout.tsx                   ← Layout del grupo (Tab Navigator o Stack Navigator)
│       └── users/
│           └── index.tsx                 ← Pantalla /users: ensambla layout + UserList
│
├── src/                                  ← Lógica propia del proyecto (crear manualmente)
│   ├── lib/
│   │   └── axios.ts                      ← Instancia de Axios con baseURL e interceptor JWT   ⚠️ crear manualmente
│   │
│   ├── store/
│   │   └── auth.store.ts                 ← Estado global de autenticación (Zustand)           ⚠️ crear manualmente
│   │
│   ├── components/
│   │   └── Button.tsx                    ← Ejemplo de componente UI reutilizable              ⚠️ crear manualmente
│   │
│   ├── hooks/
│   │   └── useDebounce.ts                ← Ejemplo de hook genérico reutilizable              ⚠️ crear manualmente
│   │
│   ├── constants/
│   │   └── app.constants.ts              ← Valores fijos reutilizables                        ⚠️ crear manualmente
│   │
│   ├── utils/
│   │   └── formatDate.ts                 ← Funciones puras de utilidad                        ⚠️ crear manualmente
│   │
│   └── features/
│       └── users/
│           ├── users.types.ts            ← Interfaces TypeScript del dominio                  ⚠️ crear manualmente
│           ├── users.schema.ts           ← Esquemas Zod para formularios                      ⚠️ crear manualmente
│           ├── users.service.ts          ← Llamadas HTTP (usa la instancia de Axios)          ⚠️ crear manualmente
│           ├── users.queries.ts          ← Hooks TanStack Query (useQuery, useMutation)       ⚠️ crear manualmente
│           └── UserList.tsx              ← Componente del dominio                             ⚠️ crear manualmente
│
├── assets/                               ← Generado por Expo: imágenes, fuentes, iconos
├── .env
├── .env.example
├── .gitignore
├── app.json                              ← Configuración de la app (nombre, íconos, splash)
├── babel.config.js
├── global.css                            ← Punto de entrada de NativeWind
├── metro.config.js                       ← Configuración del bundler Metro
├── nativewind-env.d.ts                   ← Tipos generados por NativeWind
├── tailwind.config.js                    ← Configuración de Tailwind para NativeWind
├── tsconfig.json
└── package.json
```

---

## Responsabilidad de cada carpeta

| Carpeta | Responsabilidad | Ejemplo |
|---------|-----------------|---------|
| `app/` | Rutas file-based de Expo Router. Cada archivo es una pantalla o un layout. No contiene lógica de negocio | `app/(main)/users/index.tsx` |
| `src/lib/` | Infraestructura global: clientes HTTP, configuraciones de librerías externas | `axios.ts` |
| `src/store/` | Estado global del cliente: auth, preferencias de UI | `auth.store.ts` |
| `src/components/` | Piezas de UI reutilizables sin lógica de negocio. Pueden usarse en cualquier feature | `Button.tsx` |
| `src/hooks/` | Hooks genéricos no ligados a ningún dominio. Si un hook es específico de una feature, vive dentro de ella | `useDebounce.ts` |
| `src/constants/` | Valores fijos usados en múltiples lugares del proyecto | `app.constants.ts` |
| `src/utils/` | Funciones puras de utilidad: formateo, cálculos, transformaciones. Sin efectos secundarios, sin estado | `formatDate.ts` |
| `src/features/` | Dominios de negocio. Cada feature agrupa sus propios tipos, schemas, servicios, queries y componentes | `features/users/` |

> **¿Por qué `app/` en la raíz y `src/` separado?**  
> Expo Router requiere que las rutas estén en `app/`. Colocar la lógica propia ahí mezclaría pantallas con infraestructura. Separar en `src/` mantiene la misma convención que los scaffoldings de React + Vite y Next.js — los estudiantes reconocen el patrón inmediatamente.

---

## Arquitectura Multicapa

| Capa | Archivo | Responsabilidad |
|------|---------|-----------------|
| Tipos | `src/features/users/users.types.ts` | Interfaces TypeScript del dominio |
| Schema | `src/features/users/users.schema.ts` | Validación de formularios con Zod |
| Servicio | `src/features/users/users.service.ts` | Llamadas HTTP, abstrae Axios |
| Queries | `src/features/users/users.queries.ts` | Caché y sincronización con TanStack Query |
| Store | `src/store/auth.store.ts` | Estado global del cliente (Zustand) |
| Vista | `src/features/users/UserList.tsx` | Componente del dominio, presentación y eventos |
| Pantalla | `app/(main)/users/index.tsx` | Ruta de Expo Router: renderiza el componente de dominio |

> **¿Cuál es la diferencia entre Servicio y Queries?**  
> El **servicio** contiene las funciones puras que hacen la llamada HTTP (`getUsers()`, `createUser()`). Los **queries** envuelven esas funciones en hooks de TanStack Query (`useUsers()`, `useCreateUser()`) que agregan caché, estados de carga y sincronización automática. El componente solo importa hooks — nunca llama a Axios directamente.

---

## Paso a Paso

### 1. Crear el proyecto con Expo

```bash
npx create-expo-app@latest mi_proyecto --template blank-typescript
cd mi_proyecto
```

> **`--template blank-typescript`** genera el proyecto mínimo con TypeScript, sin tabs ni navegación preconfigurada. Es el punto de partida más limpio para aplicar la arquitectura desde cero.

### 2. Instalar Expo Router

```bash
npx expo install expo-router react-native-safe-area-context \
  react-native-screens expo-linking expo-constants expo-status-bar
```

> Usar `npx expo install` en lugar de `npm install` para dependencias nativas — Expo resuelve automáticamente la versión compatible con el SDK instalado.

### 3. Alinear versiones de React

Antes de instalar cualquier dependencia adicional, sincronizar `react` y `react-dom` con las versiones que espera el SDK:

```bash
npx expo install react react-dom
```

> **¿Por qué este paso?** El template `blank-typescript` puede instalar `react@19.1.x`, pero `expo-router` requiere `react@19.2.x`. Si las versiones no coinciden, `npx expo install` falla con un error `ERESOLVE`. Ejecutar este comando deja que el resolver de Expo elija las versiones correctas para ambos paquetes antes de continuar.

### 4. Instalar dependencias del proyecto

```bash
# Producción — usar npx expo install para paquetes nativos
npx expo install expo-secure-store

# Producción — axios, TanStack Query, Zustand, formularios, validación
npm install axios \
            @tanstack/react-query \
            zustand \
            react-hook-form \
            zod \
            @hookform/resolvers

# NativeWind (Tailwind para React Native)
npm install nativewind tailwindcss
npm install -D babel-preset-expo babel-plugin-module-resolver
```

### 5. Configurar Expo Router en `package.json`

Agregar el campo `main` para que Expo use Expo Router como punto de entrada:

```json
{
  "main": "expo-router/entry"
}
```

### 6. Configurar `app.json`

Agregar el scheme (requerido por Expo Router para deep linking):

```json
{
  "expo": {
    "name": "mi_proyecto",
    "slug": "mi-proyecto",
    "scheme": "mi-proyecto",
    "version": "1.0.0",
    "platforms": ["ios", "android"]
  }
}
```

### 7. Configurar NativeWind

**`tailwind.config.js`** (crear en la raíz):

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

**`global.css`** (crear en la raíz):

```css
@import "tailwindcss";
```

**`metro.config.js`** (crear en la raíz):

```javascript
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, { input: './global.css' });
```

**`babel.config.js`** (reemplazar el contenido generado):

```javascript
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
    plugins: [
      [
        'module-resolver',
        {
          root: ['.'],
          alias: { '@': '.' },
        },
      ],
    ],
  };
};
```

**`nativewind-env.d.ts`** (crear en la raíz):

```typescript
/// <reference types="nativewind/types" />
```

### 8. Configurar TypeScript — `tsconfig.json`

Reemplazar el contenido generado con:

```json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

> **`baseUrl` + `paths`** habilitan el alias `@/` para importar desde cualquier archivo sin rutas relativas. `@/src/features/users/...` funciona igual que en los scaffoldings de React + Vite y Next.js.

### 9. Scaffolding de carpetas y archivos

```bash
# Rutas de Expo Router
mkdir -p app/\(main\)/users
touch app/_layout.tsx
touch app/index.tsx
touch app/\(main\)/_layout.tsx
touch app/\(main\)/users/index.tsx

# Lógica propia
mkdir -p src/lib src/store src/components \
         src/hooks src/constants src/utils \
         src/features/users

touch src/lib/axios.ts
touch src/store/auth.store.ts
touch src/components/Button.tsx
touch src/hooks/useDebounce.ts
touch src/constants/app.constants.ts
touch src/utils/formatDate.ts

touch src/features/users/users.types.ts
touch src/features/users/users.schema.ts
touch src/features/users/users.service.ts
touch src/features/users/users.queries.ts
touch src/features/users/UserList.tsx

# Entorno
touch .env .env.example
```

### 10. Archivos de configuración

**`.env`**:

```ini
EXPO_PUBLIC_API_URL=http://localhost:8000/api/v1
EXPO_PUBLIC_APP_NAME=Mi App
```

> ⚠️ En Expo, **solo las variables que empiezan con `EXPO_PUBLIC_`** son expuestas al código del cliente. Variables sin ese prefijo no están disponibles en el bundle — nunca expongas secretos aquí.

**`.env.example`**:

```ini
EXPO_PUBLIC_API_URL=
EXPO_PUBLIC_APP_NAME=
```

**`.gitignore`** (agregar al generado por Expo):

```
.env
```

---

## Archivos de la Aplicación

### `app/_layout.tsx`

```tsx
// Layout raíz de la aplicación.
// Registra los proveedores globales: QueryClientProvider para TanStack Query.
// Stack es el navegador de pila por defecto de Expo Router.

import '../global.css';
import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ headerShown: false }} />
    </QueryClientProvider>
  );
}
```

> **`import '../global.css'`** debe estar en el layout raíz para que NativeWind inyecte los estilos de Tailwind globalmente.

### `app/index.tsx`

```tsx
// Pantalla raíz — redirige a /users.
// Expo Router usa <Redirect> en lugar de Navigate de React Router.

import { Redirect } from 'expo-router';

export default function Index() {
  return <Redirect href="/(main)/users" />;
}
```

### `app/(main)/_layout.tsx`

```tsx
// Layout del grupo (main): pantallas con header común.
// Agregar Tab Navigator aquí cuando se implementen múltiples secciones.

import { Stack } from 'expo-router';

export default function MainLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#2563eb' },
        headerTintColor: '#ffffff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    />
  );
}
```

### `app/(main)/users/index.tsx`

```tsx
// Pantalla de usuarios.
// Responsabilidad única: declarar el título del header y renderizar el componente de dominio.

import { Stack } from 'expo-router';
import { UserList } from '@/src/features/users/UserList';

export default function UsersScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Usuarios' }} />
      <UserList />
    </>
  );
}
```

---

## Infraestructura Global

### `src/lib/axios.ts`

```typescript
// Instancia configurada de Axios.
// Centraliza la baseURL y agrega el token JWT a cada request automáticamente.
// El token se lee desde expo-secure-store en lugar de localStorage.

import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

> **¿Por qué `expo-secure-store` en lugar de `localStorage`?**  
> `localStorage` no existe en React Native. `expo-secure-store` guarda los tokens de forma cifrada usando el keychain del sistema operativo (iOS Keychain / Android Keystore) — la práctica estándar para tokens en apps móviles.

---

## Estado Global — Zustand

### `src/store/auth.store.ts`

```typescript
// Store de autenticación con Zustand.
// Guarda el token en memoria para acceso síncrono durante la sesión.
// La persistencia en disco usa expo-secure-store (operación asíncrona).

import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';

interface AuthState {
  accessToken:     string | null;
  isAuthenticated: boolean;
  login:  (accessToken: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken:     null,
  isAuthenticated: false,

  login: async (accessToken) => {
    await SecureStore.setItemAsync('access_token', accessToken);
    set({ accessToken, isAuthenticated: true });
  },

  logout: async () => {
    await SecureStore.deleteItemAsync('access_token');
    set({ accessToken: null, isAuthenticated: false });
  },
}));
```

> **¿Por qué `login` y `logout` son `async`?**  
> `SecureStore` realiza operaciones de I/O con el keychain del sistema operativo, que son inherentemente asíncronas. El store refleja esa realidad en la firma de sus métodos.

---

## Skeletons de utilidades

### `src/components/Button.tsx`

```tsx
// Componente UI reutilizable.
// No tiene lógica de negocio — solo apariencia y comportamiento genérico.

import { TouchableOpacity, Text } from 'react-native';

interface ButtonProps {
  onPress: () => void;
  label:   string;
  disabled?: boolean;
}

export function Button({ onPress, label, disabled = false }: ButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      className={`px-4 py-2 rounded-lg ${disabled ? 'bg-gray-300' : 'bg-blue-600'}`}
    >
      <Text className="text-white font-semibold text-center">{label}</Text>
    </TouchableOpacity>
  );
}
```

### `src/hooks/useDebounce.ts`

```typescript
// Hook genérico de debounce.
// Retrasa la actualización de un valor hasta que el usuario deja de cambiar el input.

import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay = 500): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
```

### `src/constants/app.constants.ts`

```typescript
export const APP_NAME = process.env.EXPO_PUBLIC_APP_NAME ?? 'Mi App';

export const ROLES = {
  ADMIN: 'admin',
  USER:  'user',
} as const;

export const PAGINATION = {
  DEFAULT_PAGE:     1,
  DEFAULT_PER_PAGE: 10,
} as const;
```

### `src/utils/formatDate.ts`

```typescript
export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat('es-MX', {
    year: 'numeric', month: 'long', day: 'numeric',
  }).format(new Date(dateString));
}
```

---

## Esqueleto de Capas — Feature `users`

### `src/features/users/users.types.ts`

```typescript
// Interfaces TypeScript del dominio User.
// Reflejan la forma de los datos que devuelve la API.

export interface User {
  id:         number;
  name:       string;
  email:      string;
  is_active:  boolean;
  created_at: string;
}

export interface CreateUserPayload {
  name:  string;
  email: string;
}

// Nota: los campos usan snake_case porque reflejan la respuesta de Django.
// Si el backend es Node.js (Express, NestJS) y devuelve camelCase,
// cambiar is_active → isActive y created_at → createdAt.
```

### `src/features/users/users.schema.ts`

```typescript
// Schemas Zod del dominio User.
// Compartido entre llamadas al servicio y formularios React Hook Form.

import { z } from 'zod';

export const createUserSchema = z.object({
  name:  z.string().min(1, 'El nombre es requerido').max(100),
  email: z.string().email('Formato de email inválido'),
});

export type CreateUserFormValues = z.infer<typeof createUserSchema>;
```

### `src/features/users/users.service.ts`

```typescript
// Servicio: funciones puras que realizan las llamadas HTTP.
// No sabe nada de caché ni de React — solo Axios y tipos.

import { api } from '@/src/lib/axios';
import type { User, CreateUserPayload } from './users.types';

export async function getUsers(): Promise<User[]> {
  const { data } = await api.get<User[]>('/users/');
  return data;
}

export async function createUser(payload: CreateUserPayload): Promise<User> {
  const { data } = await api.post<User>('/users/', payload);
  return data;
}
```

### `src/features/users/users.queries.ts`

```typescript
// Queries: hooks de TanStack Query que envuelven las funciones del servicio.
// Agregan caché, estado de carga y sincronización automática.
// El componente solo importa estos hooks — nunca llama a Axios directamente.

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getUsers, createUser } from './users.service';

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn:  getUsers,
  });
}

export function useCreateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createUser,
    onSuccess:  () => qc.invalidateQueries({ queryKey: ['users'] }),
  });
}
```

### `src/features/users/UserList.tsx`

```tsx
// Componente del dominio.
// Solo importa hooks — no conoce Axios ni TanStack Query internamente.

import { View, Text, FlatList, TextInput, ActivityIndicator } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useUsers, useCreateUser } from './users.queries';
import { createUserSchema, type CreateUserFormValues } from './users.schema';
import { Button } from '@/src/components/Button';
import { formatDate } from '@/src/utils/formatDate';
import type { User } from './users.types';

export function UserList() {
  const { data: users, isLoading, isError } = useUsers();
  const { mutate: createUser, isPending } = useCreateUser();

  const { control, handleSubmit, reset, formState: { errors } } = useForm<CreateUserFormValues>({
    resolver: zodResolver(createUserSchema),
  });

  const onSubmit = (values: CreateUserFormValues) => {
    createUser(values, { onSuccess: () => reset() });
  };

  if (isLoading) return <ActivityIndicator className="flex-1 mt-10" />;
  if (isError)   return <Text className="p-4 text-red-500">Error al cargar usuarios.</Text>;

  return (
    <View className="flex-1 p-4">

      {/* Formulario */}
      <View className="mb-6 gap-2">
        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, value } }) => (
            <TextInput
              onChangeText={onChange}
              value={value}
              placeholder="Nombre"
              className="border rounded-lg px-3 py-2"
            />
          )}
        />
        {errors.name && <Text className="text-red-500 text-sm">{errors.name.message}</Text>}

        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, value } }) => (
            <TextInput
              onChangeText={onChange}
              value={value}
              placeholder="Email"
              keyboardType="email-address"
              autoCapitalize="none"
              className="border rounded-lg px-3 py-2"
            />
          )}
        />
        {errors.email && <Text className="text-red-500 text-sm">{errors.email.message}</Text>}

        <Button
          onPress={handleSubmit(onSubmit)}
          label={isPending ? 'Creando...' : 'Crear usuario'}
          disabled={isPending}
        />
      </View>

      {/* Lista */}
      <FlatList
        data={users}
        keyExtractor={(u: User) => String(u.id)}
        renderItem={({ item: u }) => (
          <View className="border rounded-lg p-3 mb-2 flex-row justify-between items-center">
            <View>
              <Text className="font-medium">{u.name}</Text>
              <Text className="text-sm text-gray-500">{u.email}</Text>
              <Text className="text-xs text-gray-400">{formatDate(u.created_at)}</Text>
            </View>
            <View className={`px-2 py-1 rounded ${u.is_active ? 'bg-green-100' : 'bg-gray-100'}`}>
              <Text className={`text-xs ${u.is_active ? 'text-green-700' : 'text-gray-500'}`}>
                {u.is_active ? 'Activo' : 'Inactivo'}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}
```

> **¿Por qué `Controller` en lugar de `register`?**  
> En React Native no existen inputs HTML. React Hook Form usa `Controller` para integrar su estado con inputs nativos como `TextInput` — es el equivalente de `register` para componentes controlados.

---

## Conexión Backend ↔ App en Desarrollo

> Esta sección cubre la configuración necesaria para conectar la app móvil con un backend Django (u otro) corriendo en tu máquina local.

### ¿Por qué `localhost` no funciona en el dispositivo físico?

`localhost` siempre apunta al dispositivo donde corre el código. En un celular físico con Expo Go, `localhost` es el celular — no tu PC. Se necesita usar la IP local de la máquina en la red WiFi.

### 1. Obtener la IP local de tu PC

**Windows:**
```bash
ipconfig
```
Buscar `Dirección IPv4` en el adaptador **WiFi** (no Ethernet virtual ni VPN). Ejemplo: `192.168.200.111`.

**Mac/Linux:**
```bash
ifconfig | grep "inet "
```

### 2. Correr Django escuchando en todas las interfaces

Por defecto `python manage.py runserver` solo escucha en `127.0.0.1` — inaccesible desde otros dispositivos. Cambiarlo a:

```bash
python manage.py runserver 0.0.0.0:8000
```

Esto hace que Django acepte conexiones desde cualquier dispositivo en la misma red.

### 3. Actualizar `.env` en el proyecto Expo

```ini
EXPO_PUBLIC_API_URL=http://192.168.200.111:8000/api/v1
```

Reemplazar `192.168.200.111` con tu IP real. Después de cambiar el `.env`:

```bash
npx expo start --clear
```

> ⚠️ El celular y la PC deben estar conectados a **la misma red WiFi**. Si el celular usa datos móviles, no podrá alcanzar la IP local de tu PC.

### 4. Verificar la conexión antes de abrir la app

Desde el navegador de la PC, confirmar que el backend responde con la IP local:

```
http://192.168.200.111:8000/api/v1/users/
```

Si responde igual que `http://localhost:8000/api/v1/users/`, la IP está correcta.

### 5. Tabla de referencia por entorno

| Entorno | URL a usar en `EXPO_PUBLIC_API_URL` |
|---|---|
| Simulador iOS (Mac) | `http://localhost:8000/api/v1` |
| Emulador Android | `http://10.0.2.2:8000/api/v1` |
| Dispositivo físico (Expo Go) | `http://192.168.x.x:8000/api/v1` (IP local del PC) |

### 6. Permisos en el backend — modo desarrollo

El scaffolding de Django tiene `IsAuthenticated` como permiso por defecto — todos los endpoints requieren JWT. Para pruebas sin implementar el flujo de login, agregar `AllowAny` directamente en el ViewSet:

```python
# apps/users/views.py
from rest_framework.permissions import AllowAny

class UserViewSet(viewsets.ModelViewSet):
    queryset           = User.objects.all()
    serializer_class   = UserSerializer
    permission_classes = [AllowAny]  # ← solo para desarrollo/pruebas
```

> ⚠️ Revertir este cambio antes de implementar autenticación real. El comportamiento correcto es que el endpoint requiera JWT y la app obtenga el token mediante la pantalla de login.

---

## Verificación Final

```bash
npx expo start
```

- Presionar `i` para abrir en simulador iOS, `a` para Android.
- Escanear el QR con la app **Expo Go** en un dispositivo físico.

**Señales de que el setup está correcto:**

- La pantalla `/users` carga sin errores ✅
- `ActivityIndicator` aparece mientras carga y luego muestra la lista ✅
- El formulario valida con Zod antes de enviar ✅
- NativeWind aplica estilos Tailwind correctamente ✅
- TypeScript compila sin errores: `npx tsc --noEmit` ✅

> ⚠️ Si el backend corre en `localhost` y pruebas en un dispositivo físico, `localhost` no resolverá. Usar la IP local de la máquina (ej. `http://192.168.1.x:8000/api/v1`) en `EXPO_PUBLIC_API_URL`.  
> ⚠️ En el simulador de iOS, `localhost` sí funciona. En Android, usar `http://10.0.2.2:8000/api/v1` para apuntar a la máquina host.

---

## Flujo de datos — resumen

```
app/_layout.tsx         →  Proveedores globales (QueryClient)
app/(main)/_layout.tsx  →  Navegación con header
app/(main)/users/index.tsx
        ↓ renderiza
src/features/users/UserList.tsx
        ↓ importa hooks
src/features/users/users.queries.ts   ← TanStack Query: caché, loading, error
        ↓ llama funciones
src/features/users/users.service.ts   ← Funciones HTTP puras
        ↓ usa instancia
src/lib/axios.ts                      ← Axios con baseURL + interceptor JWT
        ↓ request HTTP
API REST (backend)
```

---

## Errores frecuentes y soluciones

| Error | Causa | Solución |
|-------|-------|----------|
| `Unable to resolve module expo-router` | Dependencias de Expo Router no instaladas | Ejecutar el paso 2 completo con `npx expo install` |
| `Network request failed` | Backend no accesible desde el dispositivo/simulador | En dispositivo físico usar IP local; en Android emulador usar `10.0.2.2` |
| `className` no aplica estilos | `global.css` no importado en `app/_layout.tsx` o Metro no configurado | Verificar el import en `_layout.tsx` y que `metro.config.js` usa `withNativeWind` |
| `SecureStore is not available` | Se está ejecutando en web (`expo start --web`) | `expo-secure-store` no funciona en web; usar `localStorage` condicional o la plataforma nativa |
| `Cannot read property 'xxx' of undefined` en el componente | `useUsers()` retornó `undefined` antes de cargar | Siempre verificar `isLoading` antes de renderizar los datos |
| `Type 'string \| undefined' is not assignable` | Variable de entorno sin valor por defecto | Usar `?? ''` o validar con Zod en `app.constants.ts` |
| `Invariant Violation: "main" has not been registered` | Falta el campo `"main": "expo-router/entry"` en `package.json` | Agregar el campo y reiniciar el servidor de Metro |
| `EXPO_PUBLIC_API_URL is undefined` | Variable sin prefijo `EXPO_PUBLIC_` o `.env` no cargado | Verificar el prefijo y reiniciar `npx expo start` |

---

*DSD-2303 · Desarrollo de Servicios Web · Instituto Tecnológico de Oaxaca*
