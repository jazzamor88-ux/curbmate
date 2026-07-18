import { NextResponse } from 'next/server';
import { handleBooking } from '@/lib/submissions';
import { bookingSchema } from '@/lib/schemas';

export async function POST(request: Request) {
  const parsed = bookingSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid booking payload', issues: parsed.error.flatten() }, { status: 400 });
  }

  const result = await handleBooking(parsed.data);
  return NextResponse.json({ ok: true, result });
}
