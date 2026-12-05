import { WHATSAPP_NUMBER } from "@/data/profileData";

// Builds a direct WhatsApp link with a pre-filled message.
export function waLink(message = "Namaste Baijanath ji, I would like to connect with you.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
