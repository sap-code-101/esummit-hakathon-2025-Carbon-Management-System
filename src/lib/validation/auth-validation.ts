import { z } from 'zod';

export const signupSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  type: z.enum(['Oneself', 'City Planner', 'Industry']),
  latitude: z.number(),
  longitude: z.number(),
  notifications: z.boolean()
});

export type SignupFormData = z.infer<typeof signupSchema>;