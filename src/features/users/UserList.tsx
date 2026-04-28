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