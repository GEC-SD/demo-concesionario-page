import Link from "next/link";

const navItems = [
  { label: "0km", href: "/catalogo?condicion=0km" },
  { label: "Usados", href: "/catalogo?condicion=Usado" },
  { label: "Financiacion", href: "/#financiacion" },
  { label: "Sucursales", href: "/#sucursales" },
  { label: "Posventa", href: "/#posventa" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111318]/94 text-white shadow-lg shadow-black/10 backdrop-blur-xl">
      <div className="container-shell flex h-18 items-center justify-between">
        <Link href="/" className="group flex items-center gap-3 focus-ring rounded-full" aria-label="Volver al inicio">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#ff6a00] text-xl font-black text-white shadow-lg shadow-[#ff6a00]/20 transition group-hover:scale-105">
            GC
          </span>
          <span className="leading-none">
            <span className="block text-base font-black tracking-[0.14em] sm:text-lg">GRUPO CIMA</span>
            <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-white/50">
              Concesionaria
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegacion principal">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring rounded-full px-3.5 py-2 text-sm font-semibold text-white/72 transition hover:bg-white/8 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          className="btn-primary focus-ring hidden sm:inline-flex"
          href="https://wa.me/5493515552026?text=Hola,%20quiero%20asesoramiento%20por%20un%20vehiculo"
          target="_blank"
          rel="noreferrer"
        >
          Contactanos
        </a>

        <details className="md:hidden">
          <summary className="focus-ring list-none rounded-full border border-white/20 px-4 py-2 text-sm font-bold">
            Menu
          </summary>
          <div className="absolute left-4 right-4 top-20 grid gap-2 rounded-2xl border border-white/10 bg-[#171a20] p-3 shadow-2xl">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-xl px-3 py-3 font-semibold text-white/80 transition hover:bg-white/8 hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </details>
      </div>
    </header>
  );
}
