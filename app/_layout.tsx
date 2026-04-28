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