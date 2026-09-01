"use client";

import { PageHero } from "@/components/OfferCard";
import { mailtoQuote, waUrl } from "@/lib/site";
import { FormEvent, useState } from "react";

export default function AgentePage() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("nombre") || "");
    const phone = String(data.get("whatsapp") || "");
    const email = String(data.get("correo") || "");
    const msg = `Hola María, quiero información para certificarme como agente. Nombre: ${name}. WhatsApp: ${phone}. Correo: ${email}.`;
    window.location.href = waUrl(msg);
    setSent(true);
  }

  return (
    <>
      <PageHero
        image="/images/cert-fam.jpeg"
        kicker="Certifícate"
        title="Inicia tu negocio desde cero como agente de viajes independiente"
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-2">
        <div className="space-y-4 text-[#56585e]">
          <p>
            Emprende con el respaldo de una agencia internacional y mentoría
            especializada. Con Vacaciones de Café y Archer Travel desarrollas tu
            emprendimiento desde casa.
          </p>
          <h2 className="text-2xl font-bold text-[#1a1a1a]">Qué incluye</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>No necesitas experiencia previa.</li>
            <li>Herramientas profesionales y plataformas especializadas.</li>
            <li>Acreditación como agente de viajes independiente.</li>
            <li>Soporte y actualizaciones continuas.</li>
          </ul>
          <h2 className="text-2xl font-bold text-[#1a1a1a]">Planes de inversión</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Plan Evo Basics: inscripción $49.99 USD, cuota mensual $49.99 USD.</li>
            <li>
              Plan Evo Essentials: inscripción $89.99 USD, cuota mensual $89.99 USD
              ($79.99 LATAM).
            </li>
            <li>
              Plan Evo Paquete: inscripción $299.99 USD, cuota mensual $89.99 USD
              ($79.99 LATAM).
            </li>
          </ul>
          <p className="text-sm">
            Información orientativa. No garantiza resultados económicos. Sujeta a
            términos de Archer Travel. Garantía de 10 días según el programa.
          </p>
        </div>
        <form onSubmit={onSubmit} className="space-y-4 rounded-2xl bg-white p-6">
          <h2 className="text-2xl font-bold text-[#1a1a1a]">Solicitar sesión informativa</h2>
          <label className="block text-sm">
            Nombre completo
            <input
              required
              name="nombre"
              className="mt-1 w-full border border-[#dadce0] px-3 py-2"
            />
          </label>
          <label className="block text-sm">
            Tu WhatsApp
            <input
              required
              name="whatsapp"
              className="mt-1 w-full border border-[#dadce0] px-3 py-2"
            />
          </label>
          <label className="block text-sm">
            Tu correo
            <input
              required
              type="email"
              name="correo"
              className="mt-1 w-full border border-[#dadce0] px-3 py-2"
            />
          </label>
          <button
            type="submit"
            className="bg-[#253b56] px-5 py-2.5 text-sm font-bold text-white"
          >
            Enviar información
          </button>
          {sent ? (
            <p className="text-sm">Te abro WhatsApp para completar el envío.</p>
          ) : null}
          <a className="block text-sm underline" href={mailtoQuote("Sesión informativa agente")}>
            O escríbeme por correo
          </a>
        </form>
      </section>
    </>
  );
}
