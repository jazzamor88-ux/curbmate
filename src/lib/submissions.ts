import { appendSheetRow } from './googleSheets';
import { sendNotification } from './mail';
import type { BookingPayload, HelperPayload } from './schemas';

export async function handleBooking(payload: BookingPayload) {
  const values = [new Date().toISOString(), payload.name, payload.email, payload.phone, payload.city, payload.service, payload.preferredDate, payload.details];
  const sheet = await appendSheetRow('Bookings!A:H', values);
  const mail = await sendNotification('New CurbMate Canada booking', values);
  return { sheet, mail };
}

export async function handleHelper(payload: HelperPayload) {
  const values = [new Date().toISOString(), payload.name, payload.email, payload.phone, payload.city, payload.availability, payload.experience];
  const sheet = await appendSheetRow('Helpers!A:G', values);
  const mail = await sendNotification('New CurbMate Canada helper application', values);
  return { sheet, mail };
}
