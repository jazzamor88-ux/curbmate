import { NextResponse } from 'next/server';
import { handleHelper } from '@/lib/submissions';
import { validateHelper, type FieldErrors, type HelperFormData } from '@/lib/schemas';
import type { ZodError } from 'zod';

function toFieldErrors(error: ZodError<HelperFormData>): FieldErrors<HelperFormData> {
  return error.issues.reduce<FieldErrors<HelperFormData>>((errors, issue) => {
    const field = issue.path[0] as keyof HelperFormData | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
    return errors;
  }, {});
}

export async function POST(request: Request) {
  try {
    const parsed = validateHelper(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: 'Please review the highlighted fields.', fieldErrors: toFieldErrors(parsed.error) },
        { status: 400 },
      );
    }

    await handleHelper(parsed.data);
    return NextResponse.json({ success: true, message: 'Submission received successfully.' });
  } catch (error) {
    console.error('Helper submission failed:', error);
    return NextResponse.json({ success: false, message: 'We could not submit the form. Please try again.' }, { status: 500 });
  }
}
