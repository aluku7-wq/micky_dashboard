import { z } from 'zod';

export const adminLoginValidation = z.object({
  email: z.email('Invalid email address'),
  password: z.string().min(5, 'Password must be at least 5 characters'),
});

export const forgotPaasowrdValidation = z.object({
  email: z.email('Invalid email address'),
});

export const resetPassowrdValidation = z
  .object({
    password: z.string().min(5, 'Password must be at least 5 characters'),
    confirmPassword: z.string().min(5, 'Password must be at least 5 characters'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'passwords do match',
    path: ['confirmPassword'],
  });

export type AdminLoginInput = z.infer<typeof adminLoginValidation>;
export type ForgotPaasowrdInput = z.infer<typeof forgotPaasowrdValidation>;
export type ResetPassowrdInput = z.infer<typeof resetPassowrdValidation>;
