import Link from "next/link";
import { ContactPanel } from "@/app/components/ContactPanel";
import { Footer } from "@/app/components/Footer";
import { Header } from "@/app/components/Header";
import { VehicleCard } from "@/app/components/VehicleCard";
import { branches, brands, vehicles } from "@/lib/inventory";

const featured = vehicles.filter((vehicle) => vehicle.featured);

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-[#111318] text-white">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=85"
            alt="Vehiculo deportivo en showroom"
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-38"
          />
          <div className="absolute inset-0 -z-10 bg-[#111318]/58" />
          <div className="container-shell grid min-h-[calc(100svh-72px)] items-end gap-8 py-10 lg:grid-cols-[1.04fr_0.78fr]">
            <div className="max-w-4xl pb-8">
              <p className="eyebrow">Stock curado, financiacion visible</p>
              <h1 className="mt-5 max-w-4xl text-5xl font-black leading-[0.96] tracking-normal sm:text-7xl lg:text-8xl">
                Tu proximo vehiculo, sin vueltas.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/74">
                Un catalogo claro para comparar 0km, usados y pickups con precio,
                cuotas estimadas, ficha completa y contacto directo con un asesor.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link className="btn-primary focus-ring" href="/catalogo">
                  Ver catalogo
                </Link>
                <Link className="btn-secondary focus-ring" href="/#sucursales">
                  Ver sucursales
                </Link>
              </div>
            </div>

            <div className="soft-panel mb-6 border-white/14 bg-white/12 p-4 text-white">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-white/52">
                    Busqueda rapida
                  </p>
                  <h2 className="mt-1 text-2xl font-black">Empeza por condicion</h2>
                </div>
                <span className="rounded-full bg-[#ff6a00] px-3 py-1 text-xs font-black">Online</span>
              </div>
              <div className="mt-5 grid gap-3">
                <div className="grid grid-cols-2 gap-2">
                  <Link href="/catalogo?condicion=0km" className="focus-ring rounded-2xl bg-white px-4 py-4 text-center text-sm font-black text-[#111318] transition hover:bg-[#ff6a00] hover:text-white">
                    0km
                  </Link>
                  <Link href="/catalogo?condicion=Usado" className="focus-ring rounded-2xl border border-white/16 px-4 py-4 text-center text-sm font-black text-white transition hover:border-white hover:bg-white hover:text-[#111318]">
                    Usados
                  </Link>
                </div>
                <div className="grid gap-2 sm:grid-cols-3">
                  {["Auto", "SUV", "Pickup"].map((type) => (
                    <Link key={type} href={`/catalogo?tipo=${type}`} className="focus-ring rounded-2xl border border-white/14 px-4 py-3 text-center text-sm font-bold text-white/78 transition hover:border-[#ff6a00] hover:text-white">
                      {type}
                    </Link>
                  ))}
                </div>
                <Link href="/catalogo?orden=menor-precio" className="btn-primary focus-ring w-full">
                  Ver oportunidades
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-10">
          <div className="container-shell grid gap-3 md:grid-cols-4">
            {[
              ["24 hs", "respuesta comercial"],
              ["72 meses", "plazos posibles"],
              ["3 sedes", "stock por ciudad"],
              ["Ficha full", "datos clave visibles"],
            ].map(([value, label]) => (
              <div key={value} className="rounded-2xl border border-black/8 bg-[#f8f6f1] p-5">
                <p className="text-3xl font-black text-[#111318]">{value}</p>
                <p className="mt-1 text-sm font-bold uppercase tracking-wide text-black/45">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="catalogo" className="py-16">
          <div className="container-shell">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="eyebrow">Destacados</p>
                <h2 className="mt-2 max-w-2xl text-4xl font-black leading-tight text-[#111318]">
                  Unidades listas para mirar primero
                </h2>
              </div>
              <Link href="/catalogo" className="btn-ghost focus-ring">
                Ver todos
              </Link>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((vehicle) => (
                <VehicleCard key={vehicle.slug} vehicle={vehicle} />
              ))}
            </div>
          </div>
        </section>

        <section id="financiacion" className="bg-[#111318] py-16 text-white">
          <div className="container-shell grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <p className="eyebrow">Financiacion</p>
              <h2 className="mt-2 text-4xl font-black leading-tight">Presupuesto antes de visitar la sucursal</h2>
              <p className="mt-4 max-w-xl text-white/62">
                La consulta llega con contexto: vehiculo, condicion, sucursal y forma
                de pago esperada. Menos ida y vuelta, mas conversion.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {["Tasa 0% en seleccionados", "UVA hasta 72 meses", "Usado como parte de pago"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/7 p-5 transition hover:-translate-y-1 hover:bg-white/10">
                  <p className="text-sm font-black uppercase tracking-[0.18em] text-[#ff6a00]">Modulo</p>
                  <h3 className="mt-8 text-xl font-black leading-tight">{item}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/55">Preparado para CRM y lineas financieras editables.</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-10">
          <div className="container-shell">
            <p className="text-center text-xs font-black uppercase tracking-[0.24em] text-black/40">Marcas disponibles</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {brands.map((brand) => (
                <Link key={brand} href={`/catalogo?marca=${brand}`} className="focus-ring rounded-full border border-black/10 px-5 py-3 text-sm font-black text-[#111318] transition hover:border-[#ff6a00] hover:text-[#d95500]">
                  {brand}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="sucursales" className="py-16">
          <div className="container-shell grid gap-8 lg:grid-cols-[1fr_0.78fr]">
            <div>
              <p className="eyebrow">Donde estamos</p>
              <h2 className="mt-2 max-w-2xl text-4xl font-black leading-tight">
                Stock, asesores y test drive por sucursal
              </h2>
              <div className="mt-8 grid gap-4">
                {branches.map((branch) => (
                  <article key={branch.name} className="panel p-5 transition hover:-translate-y-1 hover:shadow-xl">
                    <p className="text-xl font-black">{branch.city} / {branch.name}</p>
                    <p className="mt-2 text-black/60">{branch.address}</p>
                    <p className="mt-1 text-sm font-bold text-black/45">{branch.schedule}</p>
                  </article>
                ))}
              </div>
            </div>
            <ContactPanel />
          </div>
        </section>

        <section id="posventa" className="bg-[#ebe6dc] py-14">
          <div className="container-shell flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="eyebrow">Posventa</p>
              <h2 className="mt-2 text-3xl font-black">Service oficial, repuestos y accesorios</h2>
            </div>
            <a className="btn-dark focus-ring" href="https://wa.me/5493515552026?text=Hola,%20quiero%20pedir%20un%20turno%20de%20posventa" target="_blank" rel="noreferrer">
              Pedir turno
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
