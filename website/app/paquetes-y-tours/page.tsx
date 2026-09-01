import { OfferCard, PageHero } from "@/components/OfferCard";
import { cruises, packages } from "@/lib/offers";

export const metadata = {
  title: "Paquetes y tours por el mundo",
};

export default function PaquetesPage() {
  return (
    <>
      <PageHero
        image="/images/pkg-europa.webp"
        kicker="Itinerarios"
        title="Paquetes y tours por todo el mundo"
      />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="max-w-2xl text-[#56585e]">
          Nuestros itinerarios están diseñados con precisión para llevarte a los
          rincones del mundo que esperan por ti. Si no ves tu destino, pregunta.
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {packages.map((offer) => (
            <OfferCard key={offer.slug} offer={offer} />
          ))}
        </div>
        <h2 className="mt-16 text-3xl font-bold text-[#1a1a1a]">Cruceros destacados</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {cruises.map((offer) => (
            <OfferCard key={offer.slug} offer={offer} />
          ))}
        </div>
      </section>
    </>
  );
}
