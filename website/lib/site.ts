export const site = {
  name: "Vacaciones de Café",
  email: "viajes@vacacionesdecafe.com",
  phones: ["+52 33 1810 7470", "+52 33 1607 6946"],
  whatsapp: "523318107470",
  cst: "CST# 2001330-10",
  archer: "Archer Travel Services Inc.",
  tagline: "Un destino a la vez; una nueva historia que contar",
} as const;

export const nav = [
  { href: "/promociones-paquetes-disney", label: "Promociones" },
  { href: "/cruceros", label: "Cruceros" },
  { href: "/disney-and-parques", label: "Disney & Parques" },
  { href: "/hoteles", label: "Hoteles" },
  { href: "/paquetes-y-tours", label: "Paquetes y Tours" },
  { href: "/se-agente-de-viajes", label: "Emprende con Nosotros | Certifícate" },
] as const;

export function waUrl(text?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function mailtoQuote(subject: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}
