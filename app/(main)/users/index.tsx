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