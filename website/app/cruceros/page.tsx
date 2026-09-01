import Image from "next/image";
import { OfferCard, PageHero } from "@/components/OfferCard";
import { QuoteLink } from "@/components/WhatsAppButton";
import { cruises } from "@/lib/offers";

export const metadata = {
  title: "Cruceros Disney, Royal y viajes corporativos",
};

const logos = [
  { src: "/images/logo-disney-cruise.png", alt: "Disney Cruise Line" },
  { src: "/images/logo-royal.png", alt: "Royal Caribbean" },
  { src: "/images/logo-princess.png", alt: "Princess Cruises" },
  { src: "/images/logo-virgin.png", alt: "Virgin Voyages" },
];

export default function CrucerosPage() {
  return (
    <>
      <PageHero
        image="/images/cruise-disney-islands.jpeg"
        kicker="Todo incluido"
        title="Descubre tu próximo destino en un crucero de lujo por Alaska o el Caribe"
      />
      <section className="mx-auto max-w-4xl space-y-6 px-4 py-16 text-[#56585e]">
        <p>
          ¿Sabías que los cruceros son todo incluido? Elige el itinerario ideal y
          olvídate de todo. Solo disfruta.
        </p>
        <p>
          Hacer un crucero es una de las mejores formas de conocer varios destinos
          en un solo viaje. Desde Alaska hasta el Caribe, cada experiencia está
          pensada para que viajes sin preocupaciones.
        </p>
        <h2 className="text-3xl font-bold text-[#1a1a1a]">
          Cruceros corporativos: premia a tu equipo a bordo
        </h2>
        <p>
          Los cruceros son una alternativa para viajes corporativos, incentivos,
          congresos y capacitaciones. El entorno se convierte en parte de la
          experiencia.
        </p>
        <QuoteLink
          label="Solicitar asesoría para viajes corporativos"
          subject="crucero corporativo"
        />
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-[#1a1a1a]">Navieras con las que trabajamos</h2>
          <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
            {logos.map((logo) => (
              <div key={logo.alt} className="relative h-20">
                <Image src={logo.src} alt={logo.alt} fill className="object-contain" />
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-[#56585e]">
            Vacaciones de Café es una agencia de viajes independiente. Los nombres
            comerciales, logotipos y marcas de Disney, Royal Caribbean, Princess
            Cruises y Virgin Voyages son propiedad de sus respectivos dueños y se
            utilizan en este sitio exclusivamente con fines informativos y de
            promoción de sus servicios.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          {cruises.map((offer) => (
            <OfferCard key={offer.slug} offer={offer} />
          ))}
        </div>
      </section>
    </>
  );
}
