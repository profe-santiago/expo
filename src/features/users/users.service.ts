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