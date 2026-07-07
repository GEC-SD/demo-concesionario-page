"use client";

import { useEffect, useRef, useState } from "react";

const whatsappNumber = "5493515552026";

const options = [
  {
    label: "Consultar por un usado",
    description: "Stock, kilometraje, precio y financiacion.",
    badge: "Usado",
    message:
      "Hola, quiero consultar por un vehiculo usado. Me gustaria recibir opciones disponibles, precios y financiacion.",
  },
  {
    label: "Consultar por un 0km",
    description: "Entrega, planes, colores y formas de pago.",
    badge: "0km",
    message:
      "Hola, quiero consultar por un vehiculo 0km. Me gustaria recibir modelos disponibles, entrega y opciones de financiacion.",
  },
];

function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function FloatingWhatsApp() {
  const widgetRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setMounted(true), 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function closeOnOutsidePointer(event: PointerEvent) {
      const target = event.target;

      if (target instanceof Node && widgetRef.current?.contains(target)) {
        return;
      }

      setIsOpen(false);
    }

    window.addEventListener("pointerdown", closeOnOutsidePointer);

    return () => window.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [isOpen]);

  if (!mounted) {
    return null;
  }

  return (
    <div ref={widgetRef} className="fixed bottom-6 right-6 z-[999] flex flex-col items-end gap-3">
      {isOpen ? (
        <div className="w-[min(calc(100vw-2rem),350px)] overflow-hidden rounded-[1.65rem] border border-black/10 bg-white shadow-2xl shadow-black/18">
          <div className="bg-[#111318] px-5 pb-4 pt-5 text-white">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.7rem] font-black uppercase tracking-[0.2em] text-[#25d366]">
                  Chat directo
                </p>
                <h2 className="mt-1 text-[1.35rem] font-black leading-tight">Como podemos ayudarte?</h2>
              </div>
              <button
                type="button"
                className="focus-ring flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-[#111318]"
                onClick={() => setIsOpen(false)}
                aria-label="Cerrar opciones de WhatsApp"
              >
                <CloseIcon />
              </button>
            </div>
          </div>
          <div className="grid gap-2.5 p-3">
            {options.map((option) => (
              <a
                key={option.label}
                href={buildWhatsAppUrl(option.message)}
                target="_blank"
                rel="noreferrer"
                className="focus-ring group flex cursor-pointer items-center gap-3 rounded-2xl border border-black/8 bg-[#fbfaf7] p-3.5 text-left transition hover:-translate-y-0.5 hover:border-[#25d366] hover:bg-white hover:shadow-lg hover:shadow-black/8"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e8f8ee] text-xs font-black text-[#128c43]">
                  {option.badge}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-black text-[#111318]">{option.label}</span>
                  <span className="mt-0.5 block text-xs leading-5 text-black/55">{option.description}</span>
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/[0.04] text-[#111318] transition group-hover:bg-[#25d366] group-hover:text-white">
                  <ArrowIcon />
                </span>
              </a>
            ))}
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="focus-ring group grid h-[3.35rem] w-[3.35rem] cursor-pointer place-items-center rounded-full bg-white text-white shadow-2xl shadow-black/18 transition hover:-translate-y-1"
        aria-label={isOpen ? "Cerrar chat de WhatsApp" : "Abrir chat de WhatsApp"}
        aria-expanded={isOpen}
      >
        <span className="grid h-[2.82rem] w-[2.82rem] place-items-center rounded-full bg-[#25d366] transition group-hover:bg-[#1fbd5a]">
          <WhatsAppIcon />
        </span>
      </button>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className="h-[1.55rem] w-[1.55rem]"
      fill="currentColor"
    >
      <path d="M16.03 4.5A11.37 11.37 0 0 0 6.4 21.9L4.96 27.3l5.53-1.45a11.36 11.36 0 1 0 5.54-21.35Zm0 20.78a9.4 9.4 0 0 1-4.79-1.32l-.34-.2-3.28.86.88-3.19-.22-.34a9.4 9.4 0 1 1 7.75 4.19Zm5.17-7.03c-.28-.14-1.68-.83-1.94-.92-.26-.1-.45-.14-.64.14-.19.28-.73.92-.9 1.11-.17.19-.33.21-.61.07-.28-.14-1.2-.44-2.29-1.41-.84-.75-1.41-1.68-1.58-1.96-.17-.28-.02-.43.13-.57.13-.13.28-.33.42-.5.14-.16.19-.28.28-.47.1-.19.05-.35-.02-.5-.07-.14-.64-1.54-.88-2.11-.23-.55-.47-.47-.64-.48h-.55c-.19 0-.5.07-.76.35-.26.28-1 1-1 2.43 0 1.42 1.03 2.8 1.18 3 .14.19 2.03 3.1 4.92 4.35.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.12.56-.08 1.68-.69 1.92-1.35.24-.66.24-1.23.17-1.35-.07-.12-.26-.19-.54-.33Z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
      <path d="M5.5 5.5l9 9m0-9l-9 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
      <path d="M7.5 4.5 13 10l-5.5 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
