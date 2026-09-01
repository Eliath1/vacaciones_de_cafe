import { OfferCard, PageHero } from "@/components/OfferCard";
import { hotelPromos } from "@/lib/offers";

export const metadata = {
  title: "Viajes en crucero y paquetes Disney en promoción",
};

export default function PromocionesPage() {
  return (
    <>
      <PageHero
        image="/images/hotel-xcaret.webp"
        kicker="Ofertas"
        title="Ofertas exclusivas para viajar más"
      />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="max-w-2xl text-[#56585e]">
          Aprovecha estos precios. Reserva ahora antes de que tu destino ideal se
          agote. Todas las tarifas están sujetas a disponibilidad y no constituyen
          un contrato.
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {hotelPromos.map((offer) => (
            <OfferCard key={offer.slug} offer={offer} />
          ))}
        </div>
      </section>
    </>
  );
}
