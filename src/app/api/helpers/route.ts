import { NextResponse } from 'next/server';
import { handleHelper } from '@/lib/submissions';
import { helperSchema } from '@/lib/schemas';

export async function POST(request: Request) {
  const parsed = helperSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid helper payload', issues: parsed.error.flatten() }, { status: 400 });
  }

  const result = await handleHelper(parsed.data);
  return NextResponse.json({ ok: true, result });
}
