import Image from "next/image";
import Link from "next/link";
import { QuoteLink } from "@/components/WhatsAppButton";
import { site, waUrl } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[88vh]">
        <Image
          src="/images/hero-home.jpeg"
          alt="Viaje con Vacaciones de Café"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative mx-auto flex min-h-[88vh] max-w-5xl flex-col justify-end px-4 pb-20 text-white">
          <p className="text-2xl font-normal text-[#f1f1f1] md:text-[32px]">
            Resort, parque o crucero — solo elige, lo demás lo hago yo
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
            {site.tagline}
          </h1>
          <div className="mt-8">
            <QuoteLink label="Hablar con María" subject="asesoría general" />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-[#56585e] md:text-[32px]">
            Confianza: El punto de partida de tu próxima aventura
          </h2>
        </div>
        <div className="space-y-4 text-[18px] text-[#56585e]">
          <p>
            En un entorno donde sobran las opciones de reserva en línea, lo que
            realmente marca la diferencia es el criterio profesional. En Vacaciones
            de Café, mi labor no es solo gestionar una reserva; es asegurar que cada
            decisión en tu itinerario responda a tus expectativas de comodidad,
            seguridad y presupuesto.
          </p>
          <p>
            Como fundadora, trabajo bajo los principios de Intencionalidad, Honestidad
            y Conexión Genuina. Creo firmemente que la confianza es el primer destino
            de cualquier viaje.
          </p>
        </div>
      </section>

      <section className="bg-[#f0f0f0] py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-[32px] font-bold text-[#56585e]">
            Nuestras especialidades de viaje
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                href: "/cruceros",
                title: "Resorts y cruceros selectos",
                body: "Identificamos hoteles y líneas de cruceros que garantizan una estancia impecable. El alojamiento es el refugio de tu descanso.",
              },
              {
                href: "/disney-and-parques",
                title: "Magia en Disney y Universal",
                body: "Organizar una visita a los parques requiere logística inteligente. Tú te enfocas en la diversión.",
              },
              {
                href: "/paquetes-y-tours",
                title: "Experiencias personalizadas",
                body: "Rutas que se adaptan a tu ritmo, desde una breve escapada hasta un gran viaje internacional.",
              },
            ].map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="border border-[#dadce0] bg-white p-6"
              >
                <h3 className="text-2xl font-bold text-[#1a1a1a]">{card.title}</h3>
                <p className="mt-3 text-[18px] text-[#56585e]">{card.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2">
        <Image
          src="/images/hero-side.jpeg"
          alt=""
          width={720}
          height={900}
          className="h-auto w-full object-cover"
        />
        <div>
          <h2 className="text-[32px] font-bold text-[#56585e]">Soy María Flores</h2>
          <p className="mt-4 text-[18px] text-[#56585e]">
            Como agente independiente, mi prioridad absoluta es tu satisfacción. Al
            delegar la organización de tus días de descanso obtienes lo que las
            plataformas automatizadas no igualan:
          </p>
          <ul className="mt-6 space-y-3 text-[18px] text-[#1a1a1a]">
            <li>
              <strong>Atención directa.</strong> Un contacto humano, sin sistemas
              automatizados.
            </li>
            <li>
              <strong>Optimización de tu tiempo.</strong> Recibes únicamente las
              mejores opciones.
            </li>
            <li>
              <strong>Seguimiento real.</strong> Desde la planeación hasta tu
              regreso a casa.
            </li>
            <li>
              <strong>Transparencia.</strong> Gestión clara y profesional en cada
              compra.
            </li>
          </ul>
        </div>
      </section>

      <section className="bg-[#253b56] px-4 py-20 text-center text-white">
        <h2 className="text-3xl font-bold md:text-4xl">
          Tu próxima historia comienza con una buena decisión
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-[#f1f1f1]">
          En Vacaciones de Café estamos listos para que vivan la experiencia que tú
          y tu familia merecen.
        </p>
        <a
          href={waUrl("Hola María, quiero empezar a planear nuestro viaje.")}
          className="mt-8 inline-flex bg-white px-6 py-3 font-bold text-[#253b56]"
        >
          Escribir por WhatsApp
        </a>
      </section>
    </>
  );
}
