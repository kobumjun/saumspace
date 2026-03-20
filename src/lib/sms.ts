/**
 * SMS notification utility
 * TODO: Connect to SMS API (e.g., Twilio, NHN Cloud, Aligo) later
 */

export interface ReservationData {
  name: string;
  birthDate: string;
  birthTime: string;
  contact: string; // phone number - structure ready for SMS integration
  consultationMethod: string;
  reservationDate: string;
  notes?: string;
}

export function sendSMS(data: ReservationData): void {
  // TODO: connect to SMS API later
  // Example: await twilioClient.messages.create({ to: data.contact, body: `...` })
  console.log("[sendSMS] Would send SMS for reservation:", data.contact);
}
