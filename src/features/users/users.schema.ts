// Schemas Zod del dominio User.
// Compartido entre llamadas al servicio y formularios React Hook Form.

import { z } from 'zod';

export const createUserSchema = z.object({
  name:  z.string().min(1, 'El nombre es requerido').max(100),
  email: z.string().email('Formato de email inválido'),
});

export type CreateUserFormValues = z.infer<typeof createUserSchema>;