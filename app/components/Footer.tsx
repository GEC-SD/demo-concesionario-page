import Link from "next/link";
import { branches } from "@/lib/inventory";

export function Footer() {
  return (
    <footer className="bg-[#111318] text-white">
      <div className="container-shell grid gap-10 py-12 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-black tracking-[0.14em]">GRUPO CIMA</p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/58">
            Plataforma demo para concesionarias: catalogo, fichas, leads, financiacion,
            sucursales y venta asistida por WhatsApp.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.18em] text-[#ff6a00]">Secciones</h2>
          <div className="mt-4 grid gap-2 text-sm text-white/70">
            <Link className="transition hover:text-white" href="/catalogo">Catalogo completo</Link>
            <Link className="transition hover:text-white" href="/catalogo?condicion=0km">Vehiculos 0km</Link>
            <Link className="transition hover:text-white" href="/catalogo?condicion=Usado">Usados seleccionados</Link>
            <Link className="transition hover:text-white" href="/#financiacion">Financiacion</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.18em] text-[#ff6a00]">Sucursales</h2>
          <div className="mt-4 grid gap-3 text-sm text-white/70">
            {branches.map((branch) => (
              <p key={branch.name}>
                <strong className="text-white">{branch.city}</strong> / {branch.address}
              </p>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/45">
        Demo white-label. Datos, precios e imagenes ilustrativos.
      </div>
    </footer>
  );
}
