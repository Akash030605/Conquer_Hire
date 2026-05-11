import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919000000000"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-orange flex items-center justify-center text-white shadow-lg hover:bg-orange-glow hover:scale-110 transition-transform animate-pulse-ring"
    >
      <MessageCircle size={26} />
    </a>
  );
}
