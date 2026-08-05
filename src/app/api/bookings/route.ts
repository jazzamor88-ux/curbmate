import { NextResponse } from 'next/server';
import { handleBooking } from '@/lib/submissions';
import { validateBooking, type BookingFormData, type FieldErrors } from '@/lib/schemas';
import type { ZodError } from 'zod';

function toFieldErrors(error: ZodError<BookingFormData>): FieldErrors<BookingFormData> {
  return error.issues.reduce<FieldErrors<BookingFormData>>((errors, issue) => {
    const field = issue.path[0] as keyof BookingFormData | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
    return errors;
  }, {});
}

export async function POST(request: Request) {
  try {
    const parsed = validateBooking(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: 'Please review the highlighted fields.', fieldErrors: toFieldErrors(parsed.error) },
        { status: 400 },
      );
    }

    await handleBooking(parsed.data);
    return NextResponse.json({ success: true, message: 'Submission received successfully.' });
  } catch (error) {
    console.error('Booking submission failed:', error);
    return NextResponse.json({ success: false, message: 'We could not submit the form. Please try again.' }, { status: 500 });
  }
}
