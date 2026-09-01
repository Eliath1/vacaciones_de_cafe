import { PageHero } from "@/components/OfferCard";
import { QuoteLink } from "@/components/WhatsAppButton";

export const metadata = {
  title: "Reserva de hoteles: tarifas exclusivas",
};

export default function HotelesPage() {
  return (
    <>
      <PageHero
        image="/images/hotel-palafitos.jpg"
        kicker="Hoteles"
        title="Colección de hoteles de lujo y todo incluido: Le Blanc, Xcaret, Palafitos y más"
      />
      <section className="mx-auto max-w-4xl space-y-5 px-4 py-16 text-[#56585e]">
        <p className="text-xs text-[#56585e]">
          Algunas imágenes de destinos aéreos pueden ser propiedad de Aeroméxico
          Vacations y se usan con fines informativos.
        </p>
        <p>
          Escogemos hospedaje pensado para viajeros que buscan servicio, comodidad
          y experiencias memorables. Colaboramos con hoteles en México y en los
          principales destinos del mundo, desde resorts todo incluido hasta
          opciones exclusivas con piscinas privadas o bungalows sobre el agua.
        </p>
        <h2 className="text-3xl font-bold text-[#1a1a1a]">
          El alojamiento ideal para cada motivo de viaje
        </h2>
        <p>
          Desde complejos familiares hasta hoteles solo para adultos. La colección
          incluye marcas como Four Seasons, Palace, Nickelodeon, Secrets y Grand
          Velas, entre otras alternativas seleccionadas.
        </p>
        <QuoteLink label="Habla con un asesor por WhatsApp" subject="hoteles todo incluido" />
      </section>
    </>
  );
}
