// Builds an official WhatsApp click-to-chat URL.
// Opening this link only opens a chat with the pre-filled text.
// The visitor still has to press Send. Nothing is sent automatically.

export const DEFAULT_MESSAGE =
  "Hi OwnThink! I visited your website and would like to discuss a digital marketing project.";

export const getWhatsAppNumber = () =>
  (import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "");

export const isWhatsAppConfigured = () => getWhatsAppNumber().length >= 10;

export const getWhatsAppLink = (message = DEFAULT_MESSAGE) => {
  const number = getWhatsAppNumber();
  const text = encodeURIComponent(message);
  // If no number is configured, wa.me/?text= lets the visitor pick a contact
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`;
};