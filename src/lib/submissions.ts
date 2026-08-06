import { appendBookingRow, appendHelperRow } from './googleSheets';
import { sendNotification } from './mail';
import type { BookingFormData, HelperFormData } from './schemas';

export async function handleBooking(payload: BookingFormData) {
  const sheet = await appendBookingRow(payload);
  const mail = await sendNotification('New CurbMate Canada booking', [payload.fullName, payload.email, payload.phone, payload.city, payload.serviceNeeded, payload.servicePlan]);
  return { sheet, mail };
}

export async function handleHelper(payload: HelperFormData) {
  const sheet = await appendHelperRow(payload);
  const mail = await sendNotification('New CurbMate Canada helper application', [payload.fullName, payload.email, payload.phone, payload.city, payload.availability.join(', ')]);
  return { sheet, mail };
}
