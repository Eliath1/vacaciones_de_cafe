import Link from "next/link";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-[#253b56] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <p className="text-xl font-bold">Vacaciones de Café</p>
          <p className="mt-3 text-sm text-[#f1f1f1]">
            Agencia asociada a {site.archer}, con más de 73 años de respaldo y
            trayectoria internacional en el sector turístico.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#f1f1f1]">Contacto</p>
          <p className="mt-3 text-sm">{site.email}</p>
          {site.phones.map((p) => (
            <p key={p} className="text-sm">
              {p}
            </p>
          ))}
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#f1f1f1]">Navegación</p>
          <ul className="mt-3 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-[#a87b05]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-[#f1f1f1]">Legal</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/politica-de-privacidad" className="hover:text-[#a87b05]">
                Política de Privacidad
              </Link>
            </li>
            <li>
              <Link href="/terminos-y-condiciones" className="hover:text-[#a87b05]">
                Términos y Condiciones
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 px-4 py-6 text-center text-xs text-[#f1f1f1]">
        Vacaciones de Café es una agencia afiliada a {site.archer} {site.cst}
        <br />© {new Date().getFullYear()} Vacaciones de Café. Todos los derechos
        reservados.
      </div>
    </footer>
  );
}
