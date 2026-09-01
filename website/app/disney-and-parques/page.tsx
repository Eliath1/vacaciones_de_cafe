import Image from "next/image";
import { PageHero } from "@/components/OfferCard";
import { QuoteLink } from "@/components/WhatsAppButton";

export const metadata = {
  title: "Disney y parques: viajes mágicos y paquetes a medida",
};

const perks = [
  "Reservas con pago mínimo: asegura entradas y hospedaje y paga el resto poco a poco.",
  "Precios oficiales garantizados de Disney y Universal.",
  "Asesoría personalizada de itinerarios y mejores días para visitar.",
  "Promociones y descuentos oficiales.",
  "Reservas en plataformas oficiales.",
];

export default function DisneyPage() {
  return (
    <>
      <PageHero
        image="/images/disney-castle.jpg"
        kicker="Disney y Universal"
        title="Toda la magia para ti: boletos y paquetes a Disney y Universal"
      />
      <section className="mx-auto max-w-4xl space-y-5 px-4 py-16 text-[#56585e]">
        <p>
          Si estás planeando tus vacaciones en Disney o Universal, te ofrezco la
          mejor experiencia para que tu viaje sea inolvidable. Soy María Flores,
          agente de viajes independiente certificada por Archer Travel, con
          certificaciones oficiales de Disney y Universal.
        </p>
        <p>
          Tengo acceso directo a las plataformas oficiales de reservas. Eso
          garantiza que tus entradas y hospedaje se gestionen de forma segura, con
          los mismos precios oficiales y asesoría personalizada.
        </p>
        <h2 className="text-3xl font-bold text-[#1a1a1a]">
          Ventajas de reservar con Vacaciones de Café
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          {perks.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <QuoteLink label="Reservar tu viaje hoy" subject="Disney o Universal" />
      </section>
      <section className="grid gap-4 px-4 pb-16 md:grid-cols-3">
        {["/images/disney-epcot.jpeg", "/images/disney-iconic.jpeg", "/images/disney-moana.jpeg"].map(
          (src) => (
            <Image
              key={src}
              src={src}
              alt=""
              width={640}
              height={480}
              className="h-56 w-full rounded-2xl object-cover"
            />
          ),
        )}
      </section>
    </>
  );
}
