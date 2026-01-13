import { z } from 'zod';

export const checkoutFormSchema = z.object({
  firstName: z.string().min(2, { message: 'Имя должно содержать минимум 2 символа' }),
  lastName: z.string().min(2, { message: 'Фамилия должна содержать минимум 2 символа' }),
  email: z.string().email({ message: 'Почта обязательна для заполнения' }),
  phone: z.string().min(10, { message: 'Номер телефона обязателен для заполнения' }),
  address: z.string().min(5, { message: 'Адрес обязательный для заполнения' }),
  comment: z.string().optional(),
});

export type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;
