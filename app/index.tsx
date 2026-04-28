// Pantalla raíz — redirige a /users.
// Expo Router usa <Redirect> en lugar de Navigate de React Router.

import { Redirect } from 'expo-router';

export default function Index() {
  return <Redirect href="/(main)/users" />;
}