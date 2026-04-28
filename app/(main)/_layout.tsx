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