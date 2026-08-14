export default function WhatsAppButton({
  phoneNumber,
  message = "Halo, saya ingin berkonsultasi mengenai jasa taman.",
}) {
  if (!phoneNumber) {
    return null;
  }

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Buka konsultasi melalui WhatsApp"
      className="fixed bottom-5 right-4 z-40 flex min-h-16 items-center gap-3 rounded-full border-2 border-white bg-green-600 px-4 py-3 text-white shadow-2xl transition hover:-translate-y-1 hover:bg-green-700 sm:right-6 sm:px-6"
    >
      <svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="h-8 w-8 shrink-0 fill-current"
      >
        <path d="M16.04 3C8.87 3 3.04 8.78 3.04 15.9c0 2.27.6 4.49 1.72 6.43L3 29l6.86-1.79a13.07 13.07 0 0 0 6.17 1.56h.01C23.2 28.77 29 22.99 29 15.87 29 8.78 23.2 3 16.04 3Zm0 23.59h-.01a10.83 10.83 0 0 1-5.52-1.51l-.4-.24-4.07 1.06 1.09-3.95-.26-.41a10.64 10.64 0 0 1-1.65-5.64c0-5.92 4.85-10.73 10.82-10.73 5.96 0 10.81 4.81 10.81 10.72 0 5.91-4.85 10.7-10.81 10.7Zm5.93-8.02c-.32-.16-1.92-.94-2.22-1.05-.3-.11-.52-.16-.74.16-.22.32-.85 1.05-1.04 1.27-.19.21-.38.24-.7.08-.33-.16-1.37-.5-2.61-1.6-.97-.85-1.62-1.91-1.81-2.23-.19-.32-.02-.49.14-.65.15-.14.33-.37.49-.56.16-.18.22-.32.33-.53.11-.21.05-.4-.03-.56-.08-.16-.74-1.77-1.01-2.42-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.71 0 1.59 1.17 3.13 1.33 3.34.16.21 2.29 3.48 5.55 4.88.78.33 1.38.53 1.85.68.78.24 1.49.21 2.05.13.63-.09 1.92-.78 2.19-1.53.27-.75.27-1.39.19-1.53-.08-.13-.3-.21-.63-.37Z" />
      </svg>

      <span className="hidden text-base font-extrabold sm:inline">
        Konsultasi WhatsApp
      </span>
    </a>
  );
}