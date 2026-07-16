export default function WhatsAppButton({ phone, message = "" }) {
  if (!phone) return null;

  const sanitizedPhone = phone.replace(/\D/g, "");
  const href = `https://wa.me/${sanitizedPhone}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 rounded-md bg-green-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.87 9.87 0 0 0 4.75 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2zm5.8 14.05c-.24.68-1.42 1.3-1.95 1.36-.5.06-1.05.09-3.06-.64-2.56-.93-4.24-3.49-4.37-3.65-.13-.16-1.05-1.4-1.05-2.67 0-1.27.67-1.89.9-2.15.24-.26.53-.32.7-.32h.5c.16 0 .38-.03.58.44.24.56.8 1.94.87 2.08.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.35-.41.47-.14.14-.28.29-.12.56.16.28.7 1.16 1.51 1.88 1.04.93 1.92 1.22 2.19 1.36.28.14.44.12.6-.07.16-.19.68-.79.86-1.06.18-.28.36-.23.6-.14.24.09 1.53.72 1.79.85.26.14.44.2.5.31.06.11.06.65-.18 1.33z" />
      </svg>
      WhatsApp Dealer
    </a>
  );
}
