export type Offer = {
  slug: string;
  title: string;
  place?: string;
  dates: string;
  detail: string[];
  total: string;
  image: string;
  footnote?: string;
};

export const hotelPromos: Offer[] = [
  {
    slug: "casa-del-rector",
    title: "Casa del Rector Hotel Boutique",
    place: "Querétaro",
    dates: "11 de mayo 2027 al 15 de mayo 2027",
    detail: ["Habitación: Suite Junior", "2 adultos", "No incluye vuelos"],
    total: "MXN $37,855",
    image: "/images/hotel-rector.webp",
    footnote: "Precio sujeto a disponibilidad",
  },
  {
    slug: "hotel-xcaret",
    title: "Hotel Xcaret Mexico — All Parks / All Fun Inclusive",
    place: "Riviera Maya",
    dates: "11 de mayo 2027 al 15 de mayo 2027",
    detail: [
      "Suite con vista al jardín",
      "4 noches, 4 personas (2 adultos, 2 menores)",
      "Traslado al aeropuerto incluido",
      "No incluye vuelos",
    ],
    total: "MXN $85,566",
    image: "/images/hotel-xcaret.webp",
    footnote: "Precio sujeto a disponibilidad",
  },
  {
    slug: "playacar-palace",
    title: "Playacar Palace All Inclusive",
    dates: "18 al 23 de septiembre 2026",
    detail: [
      "5 noches, 2 personas",
      "Habitación Superior con vista parcial al mar",
      "No incluye vuelos",
    ],
    total: "MXN $34,099",
    image: "/images/hotel-playacar.webp",
    footnote: "Precio sujeto a disponibilidad",
  },
  {
    slug: "moon-palace",
    title: "Palace The Grand Cancún todo incluido",
    dates: "18 al 22 de diciembre 2027",
    detail: [
      "Habitación con vista al jardín Grand Deluxe",
      "2 adultos / 2 menores",
      "Traslado gratuito al aeropuerto compartido",
      "Crédito del resort de $500 USD",
      "No incluye vuelo",
    ],
    total: "MXN $48,025.69",
    image: "/images/hotel-moon-palace.webp",
    footnote: "Precio sujeto a disponibilidad",
  },
  {
    slug: "sun-palace",
    title: "Sun Palace solo adultos todo incluido",
    place: "Cancún",
    dates: "02 al 06 de julio 2027",
    detail: [
      "Habitación con vista superior al mar de lujo",
      "2 adultos",
      "Traslado gratuito al aeropuerto compartido",
      "Crédito del resort de $500 USD",
      "No incluye vuelos",
    ],
    total: "MXN $34,478.08",
    image: "/images/hotel-sun-palace.jpg",
    footnote: "Precio sujeto a disponibilidad",
  },
  {
    slug: "hard-rock-cabo",
    title: "Hard Rock Hotel Cabo San Lucas, México todo incluido",
    dates: "11 al 15 de marzo 2027",
    detail: [
      "Habitación de lujo king con vista parcial al mar",
      "2 adultos",
      "No incluye vuelos",
    ],
    total: "MXN $51,290",
    image: "/images/hotel-hard-rock.webp",
    footnote: "Precio sujeto a disponibilidad",
  },
];

export const packages: Offer[] = [
  {
    slug: "atenas",
    title: "Atenas y visita Islas Cícladas",
    place: "Grecia · 10 días, 8 noches en destino",
    dates: "27 de octubre al 4 de noviembre 2026",
    detail: [
      "2 adultos",
      "Categoría de hotel: Encanto",
      "Salida desde Guadalajara",
      "Incluye vuelos",
      "A pagar hoy (40%) $49,271.20 MXN",
      "Paga después (60%) 29 de julio 2026 $73,906.80 MXN",
    ],
    total: "MXN $123,178",
    image: "/images/pkg-atenas.webp",
    footnote: "Precio sujeto a disponibilidad",
  },
  {
    slug: "europa",
    title: "Aventura en Europa: Londres, Roma y París",
    place: "Inglaterra, Italia y Francia · 11 días",
    dates: "7 al 16 de noviembre 2026",
    detail: [
      "2 adultos",
      "Categoría de hotel: Superior",
      "Salida desde Guadalajara",
      "Incluye vuelos",
      "A pagar hoy (40%) $61,991.20",
      "Paga después (60%) 9 de agosto 2026 $92,986.80",
    ],
    total: "MXN $154,978",
    image: "/images/pkg-europa.webp",
    footnote: "Precio sujeto a disponibilidad",
  },
  {
    slug: "iberia",
    title: "Portugal, Marruecos y España",
    place: "19 días · 17 noches",
    dates: "26 de noviembre al 13 de diciembre",
    detail: [
      "2 adultos",
      "Categoría de hotel: Encanto",
      "Salida desde Guadalajara",
      "Incluye vuelos",
      "A pagar hoy (40%) $62,791.20",
      "Paga después (60%) 28 de agosto 2026 $94,186.80",
    ],
    total: "MXN $156,978",
    image: "/images/pkg-portugal.webp",
    footnote: "Precio sujeto a disponibilidad",
  },
];

export const cruises: Offer[] = [
  {
    slug: "disney-bahamas",
    title: "Crucero de 4 noches por las Bahamas",
    place: "Disney Fantasy · sale de Puerto Cañaveral",
    dates: "3 al 7 de febrero 2027",
    detail: [
      "2 adultos, 1 niño",
      "Camarote interior",
      "Desde $1,083 USD · $19,830.33 MXN por persona",
      "Reserva hoy; último pago 90 días antes",
      "No incluye vuelos",
    ],
    total: "Desde $1,083 USD pp",
    image: "/images/cruise-disney.webp",
    footnote: "Precio sujeto a disponibilidad",
  },
  {
    slug: "virgin",
    title: "Crucero Virgin Voyages",
    place: "Cabina vista al mar · Bermudas y Costa del Este",
    dates: "16 al 25 de abril 2026 · 9 noches todo incluido",
    detail: [
      "2 marineros",
      "Puertos: Nueva York, Royal Naval Dockyard, Nassau, Charleston",
      "Antes $1,689 USD · ahora $1,175 USD por marinero",
      "No incluye vuelos",
    ],
    total: "$1,175 USD por marinero",
    image: "/images/cruise-virgin.jpg",
    footnote: "Precio sujeto a disponibilidad",
  },
  {
    slug: "wonder",
    title: "Wonder of the Seas · Royal Caribbean",
    place: "Sale de Miami, Florida",
    dates: "16 al 20 de noviembre",
    detail: [
      "60% de descuento 2º pasajero",
      "Cabina con vista al mar, 2 adultos",
      "Impuestos, tasas y propinas incluidas",
      "Reserva con $4,000 MXN",
      "Saldo el 25 de agosto 2026",
      "No incluye vuelos",
    ],
    total: "MXN $29,480.84",
    image: "/images/cruise-wonder.webp",
    footnote: "Precio sujeto a disponibilidad",
  },
];
