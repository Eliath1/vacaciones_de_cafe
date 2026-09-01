import { site, waUrl } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <a
      href={waUrl("Hola María, vi el sitio de Vacaciones de Café y quiero asesoría.")}
      className="fixed bottom-5 right-5 z-50 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg"
      aria-label="Escribir por WhatsApp"
    >
      WhatsApp
    </a>
  );
}

export function QuoteLink({
  label = "Quiero cotizar esta promo",
  subject,
}: {
  label?: string;
  subject: string;
}) {
  return (
    <a
      href={waUrl(`Hola María, quiero cotizar: ${subject}`)}
      className="inline-flex bg-[#253b56] px-5 py-2.5 text-sm font-bold text-white"
    >
      {label}
    </a>
  );
}

export function ContactNote() {
  return (
    <p className="text-sm text-[#56585e]">
      Escríbeme a {site.email} o por WhatsApp. Las cotizaciones no son un contrato;
      disponibilidad y tarifas las confirma el proveedor.
    </p>
  );
}
