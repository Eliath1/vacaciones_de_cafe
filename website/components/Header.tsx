"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { nav, site, waUrl } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-black">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo.png"
            alt={site.name}
            width={220}
            height={48}
            className="h-10 w-auto"
            priority
          />
        </Link>
        <nav className="hidden items-center gap-5 font-serif text-sm uppercase text-white lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-[#a87b05]">
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href={waUrl("Hola María, quiero cotizar un viaje con Vacaciones de Café.")}
          className="hidden bg-[#253b56] px-4 py-2 text-sm font-bold text-white sm:inline-flex"
        >
          Cotizar
        </a>
        <button
          type="button"
          className="lg:hidden text-white"
          aria-expanded={open}
          aria-label="Abrir menú"
          onClick={() => setOpen((v) => !v)}
        >
          Menú
        </button>
      </div>
      {open ? (
        <div className="space-y-3 border-t border-white/20 px-4 py-4 lg:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block font-serif uppercase text-white hover:text-[#a87b05]"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      ) : null}
    </header>
  );
}
