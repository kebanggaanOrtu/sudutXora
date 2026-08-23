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
      aria-label="Konsultasi melalui WhatsApp"
      className="
        group
        fixed
        bottom-4
        right-4
        z-40

        flex
        items-center
        gap-2.5

        rounded-full
        border
        border-white/80
        bg-[#203321]
        px-3
        py-2.5

        !text-white

        shadow-[0_10px_30px_rgba(32,51,33,.22)]
        backdrop-blur-md

        transition-all
        duration-300

        hover:-translate-y-1
        hover:bg-[#2C5F31]
        hover:shadow-[0_15px_35px_rgba(32,51,33,.28)]

        sm:bottom-5
        sm:right-5
        sm:gap-3
        sm:px-4
        sm:py-3
      "
    >

      {/* Icon */}
      <span
        className="
          relative
          flex
          h-8
          w-8
          shrink-0
          items-center
          justify-center
          rounded-full
          bg-white
          text-[#203321]

          transition-transform
          duration-300

          group-hover:scale-105
        "
      >

        {/* Pulse */}
        <span
          className="
            absolute
            inset-0
            rounded-full
            bg-white
            opacity-20
            animate-ping
          "
        ></span>

        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="relative h-5 w-5 fill-current"
        >
          <path d="M16.04 3C8.87 3 3.04 8.78 3.04 15.9c0 2.27.6 4.49 1.72 6.43L3 29l6.86-1.79a13.07 13.07 0 0 0 6.17 1.56h.01C23.2 28.77 29 22.99 29 15.87 29 8.78 23.2 3 16.04 3Zm0 23.59h-.01a10.83 10.83 0 0 1-5.52-1.51l-.4-.24-4.07 1.06 1.09-3.95-.26-.41a10.64 10.64 0 0 1-1.65-5.64c0-5.92 4.85-10.73 10.82-10.73 5.96 0 10.81 4.81 10.81 10.72 0 5.91-4.85 10.7-10.81 10.7Zm5.93-8.02c-.32-.16-1.92-.94-2.22-1.05-.3-.11-.52-.16-.74.16-.22.32-.85 1.05-1.04 1.27-.19.21-.38.24-.7.08-.33-.16-1.37-.5-2.61-1.6-.97-.85-1.62-1.91-1.81-2.23-.19-.32-.02-.49.14-.65.15-.14.33-.37.49-.56.16-.18.22-.32.33-.53.11-.21.05-.4-.03-.56-.08-.16-.74-1.77-1.01-2.42-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.71 0 1.59 1.17 3.13 1.33 3.34.16.21 2.29 3.48 5.55 4.88.78.33 1.38.53 1.85.68.78.24 1.49.21 2.05.13.63-.09 1.92-.78 2.19-1.53.27-.75.27-1.39.19-1.53-.08-.13-.3-.21-.63-.37Z" />
        </svg>

      </span>


      {/* Text */}
      <span className="hidden pr-1 sm:block">

        <span className="block text-[9px] font-medium uppercase tracking-[0.16em] !text-white/60">
          Butuh bantuan?
        </span>

        <span className="block text-xs font-bold !text-white">
          Konsultasi
        </span>

      </span>

    </a>
  );
}