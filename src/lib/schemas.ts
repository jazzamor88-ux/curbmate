import { z } from 'zod';

const provinces = ['ON', 'QC', 'BC', 'AB', 'MB', 'SK', 'NS', 'NB', 'NL', 'PE', 'NT', 'YT', 'NU'] as const;
const bookingServices = [
  'Move garbage bins to curb',
  'Move recycling bins to curb',
  'Move organic/compost bins to curb',
  'Return bins after collection',
  'Full curbside service',
  'Other',
] as const;
const preferredTimes = ['Morning / Matin', 'Afternoon / Après-midi', 'Evening / Soir', 'Flexible / Flexible'] as const;
const binTypes = ['Garbage / Déchets', 'Recycling / Recyclage', 'Organic/Compost / Organique-Compost', 'Yard waste / Déchets de jardin'] as const;
const availabilityOptions = ['Weekday mornings', 'Weekday afternoons', 'Weekday evenings', 'Weekends', 'Flexible'] as const;
const transportationMethods = ['Car', 'Bicycle', 'Public transit', 'Walking', 'Other'] as const;
const servicePlans = ['per_bin', 'monthly'] as const;

export const formOptions = {
  provinces,
  bookingServices,
  preferredTimes,
  binTypes,
  availabilityOptions,
  transportationMethods,
  servicePlans,
};

const textInput = (schema = z.string().trim()) => z.preprocess((value) => (typeof value === 'string' ? value : ''), schema);
const requiredString = (message = 'This field is required.') => textInput(z.string().trim().min(1, message));
const email = textInput(z.string().trim().min(1, 'This field is required.').email('Please enter a valid email.'));
const requiredCheckbox = z.preprocess((value) => value === true || value === 'true' || value === 'on', z.boolean().refine((value) => value, 'This confirmation is required.'));

function isTodayOrFuture(value: string) {
  const selected = new Date(`${value}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return !Number.isNaN(selected.getTime()) && selected >= today;
}

export const bookingSchema = z.object({
  fullName: requiredString(),
  email,
  phone: requiredString(),
  address: requiredString(),
  city: requiredString(),
  province: z.enum(provinces, 'Please select a province or territory.'),
  serviceNeeded: z.enum(bookingServices, 'Please select a service.'),
  servicePlan: z.enum(servicePlans, 'Please select a service plan.'),
  preferredDate: requiredString().refine(isTodayOrFuture, 'Please select today or a future date.'),
  preferredTime: z.enum(preferredTimes, 'Please select a preferred time.'),
  numberOfBins: z.coerce.number({ error: 'Please enter a number of bins.' }).int('Please enter a whole number.').min(1, 'Please enter at least 1 bin.').max(10, 'Please enter no more than 10 bins.'),
  binTypes: z.preprocess((value) => (Array.isArray(value) ? value : []), z.array(z.enum(binTypes)).min(1, 'Please select at least one bin type.')),
  notes: textInput(z.string().trim().max(2000, 'Please keep details under 2000 characters.')).optional().default(''),
  termsAccepted: requiredCheckbox,
});

export const helperSchema = z.object({
  fullName: requiredString(),
  email,
  phone: requiredString(),
  city: requiredString(),
  province: z.enum(provinces, 'Please select a province or territory.'),
  availability: z.preprocess((value) => (Array.isArray(value) ? value : []), z.array(z.enum(availabilityOptions)).min(1, 'Please select at least one availability option.')),
  transportationMethod: z.enum(transportationMethods, 'Please select a transportation method.'),
  experience: textInput(z.string().trim().max(2000, 'Please keep experience under 2000 characters.')).optional().default(''),
  backgroundCheckAccepted: requiredCheckbox,
});

export type BookingFormData = z.infer<typeof bookingSchema>;
export type HelperFormData = z.infer<typeof helperSchema>;
export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export function validateBooking(data: unknown) {
  return bookingSchema.safeParse(data);
}

export function validateHelper(data: unknown) {
  return helperSchema.safeParse(data);
}
