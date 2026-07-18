import { google } from 'googleapis';
import { env } from './env';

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

export async function appendSheetRow(range: string, values: string[]) {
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
