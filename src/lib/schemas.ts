import { z } from 'zod';

export const bookingSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  city: z.string().min(2),
  service: z.string().min(2),
  preferredDate: z.string().min(4),
  details: z.string().max(2000).optional().default(''),
});

export const helperSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  city: z.string().min(2),
  availability: z.string().min(2),
  experience: z.string().max(2000).optional().default(''),
});

export type BookingPayload = z.infer<typeof bookingSchema>;
export type HelperPayload = z.infer<typeof helperSchema>;
