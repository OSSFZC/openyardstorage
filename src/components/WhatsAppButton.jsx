import { FaWhatsapp } from "react-icons/fa";

// 050 932 2335 in international format (UAE +971, without the leading 0).
const WHATSAPP_NUMBER = "971509322335";

// Floating WhatsApp button on every page. Bottom-left, so it never covers the
// tawk.to chat bubble, which sits bottom-right.
export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with OSS on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-5 left-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1ebe5b]"
    >
      <FaWhatsapp size={30} />
    </a>
  );
}
