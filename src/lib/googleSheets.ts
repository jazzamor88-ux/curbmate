import { google } from 'googleapis';
import { env } from './env';
import type { BookingFormData, HelperFormData } from './schemas';

async function getSheetsClient() {
  if (!env.googleSheetId || !env.googleClientEmail || !env.googlePrivateKey) {
    return null;
  }

  const auth = new google.auth.JWT({
    email: env.googleClientEmail,
    key: env.googlePrivateKey,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  return google.sheets({ version: 'v4', auth });
}

export async function appendSheetRow(range: string, values: Array<string | number | boolean>) {
  const sheets = await getSheetsClient();
  if (!sheets || !env.googleSheetId) {
    return { skipped: true };
  }

  await sheets.spreadsheets.values.append({
    spreadsheetId: env.googleSheetId,
    range,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: [values] },
  });

  return { skipped: false };
}

function createSubmissionId(prefix: 'BK' | 'HP') {
  return `${prefix}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
}

export async function appendBookingRow(payload: BookingFormData) {
  const isMonthly = payload.servicePlan === 'monthly';
  const price = isMonthly ? 45 : Number((payload.numberOfBins * 4.99).toFixed(2));

  return appendSheetRow('Bookings!A:U', [
    new Date().toISOString(),
    createSubmissionId('BK'),
    'New',
    payload.fullName,
    payload.email,
    payload.phone,
    payload.address,
    payload.city,
    payload.province,
    payload.serviceNeeded,
    isMonthly ? 'Monthly plan' : 'Pay per bin',
    payload.preferredDate,
    payload.preferredTime,
    payload.numberOfBins,
    payload.binTypes.join(', '),
    price,
    isMonthly ? 'Monthly' : 'One-time',
    payload.notes,
    payload.termsAccepted,
    'Website',
    '',
  ]);
}

export async function appendHelperRow(payload: HelperFormData) {
  return appendSheetRow('Helpers!A:M', [
    new Date().toISOString(),
    createSubmissionId('HP'),
    'New',
    payload.fullName,
    payload.email,
    payload.phone,
    payload.city,
    payload.province,
    payload.availability.join(', '),
    payload.transportationMethod,
    payload.experience,
    payload.backgroundCheckAccepted,
    'Website',
  ]);
}
