import { business } from "../config/business";

export function whatsappNumber(): string {
  const raw = business.contact?.whatsapp || business.contact?.phone || "";
  return raw.replace(/\D/g, "");
}

export function whatsappUrl(service?: string): string {
  const number = whatsappNumber();
  if (!number) return "#";

  const name = business.name;
  let message = `Hello! I would like to book an appointment at ${name}.`;
  if (service) {
    message += `\n\nService: ${service}`;
  }
  message += "\n\nPlease let me know your available appointment times. Thank you!";

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const generalAppointmentUrl = (): string => whatsappUrl();