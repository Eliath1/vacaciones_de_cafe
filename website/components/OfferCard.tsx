import Image from "next/image";
import type { Offer } from "@/lib/offers";
import { QuoteLink } from "@/components/WhatsAppButton";

export function OfferCard({ offer }: { offer: Offer }) {
  return (
    <article className="overflow-hidden border border-[#dadce0] bg-white">
      <div className="relative aspect-[16/10]">
        <Image src={offer.image} alt={offer.title} fill className="object-cover" />
      </div>
      <div className="space-y-3 p-5">
        <h3 className="text-2xl font-bold text-[#1a1a1a]">{offer.title}</h3>
        {offer.place ? <p className="text-sm text-[#56585e]">{offer.place}</p> : null}
        <p className="text-sm font-medium">{offer.dates}</p>
        <ul className="list-disc space-y-1 pl-5 text-sm text-[#56585e]">
          {offer.detail.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="text-lg font-semibold text-[#1a1a1a]">{offer.total}</p>
        {offer.footnote ? <p className="text-xs text-[#56585e]">{offer.footnote}</p> : null}
        <QuoteLink subject={offer.title} />
      </div>
    </article>
  );
}

export function PageHero({
  image,
  title,
  kicker,
}: {
  image: string;
  title: string;
  kicker?: string;
}) {
  return (
    <section className="relative min-h-[46vh] overflow-hidden">
      <Image src={image} alt="" fill priority className="object-cover" />
      <div className="absolute inset-0 bg-black/30" />
      <div className="relative mx-auto flex min-h-[46vh] max-w-5xl flex-col justify-end px-4 py-16 text-white">
        {kicker ? (
          <p className="text-sm font-bold uppercase tracking-wide text-[#f1f1f1]">{kicker}</p>
        ) : null}
        <h1 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">{title}</h1>
      </div>
    </section>
  );
}
