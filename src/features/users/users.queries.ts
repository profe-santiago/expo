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