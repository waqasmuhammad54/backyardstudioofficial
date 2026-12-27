export const WHATSAPP_NUMBER = "971585882685";

/** WhatsApp link with the first message already written. */
export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
