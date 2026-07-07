import { Footer } from "@/app/components/Footer";
import { Header } from "@/app/components/Header";
import { VehicleCard } from "@/app/components/VehicleCard";
import { brands, vehicles } from "@/lib/inventory";

type CatalogSearchParams = Promise<{
  condicion?: string;
  marca?: string;
  tipo?: string;
  orden?: string;
}>;

export default async function CatalogPage({ searchParams }: { searchParams: CatalogSearchParams }) {
  const params = await searchParams;
  const filtered = vehicles
    .filter((vehicle) => !params.condicion || vehicle.condition === params.condicion)
    .filter((vehicle) => !params.marca || vehicle.brand === params.marca)
    .filter((vehicle) => !params.tipo || vehicle.type === params.tipo)
    .sort((a, b) => {
      if (params.orden === "menor-precio") return a.price - b.price;
      if (params.orden === "menor-km") return a.km - b.km;
      return Number(b.featured) - Number(a.featured);
    });

  return (
    <>
      <Header />
      <main className="container-shell grid gap-8 py-10 lg:grid-cols-[18rem_1fr]">
        <aside className="panel h-max p-5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between gap-3">
            <p className="eyebrow">Filtros</p>
            <a className="text-xs font-black text-black/42 transition hover:text-[#d95500]" href="/catalogo">
              Limpiar
            </a>
          </div>
          <div className="mt-5 grid gap-5">
            <FilterGroup title="Condicion" items={[["Todos", "/catalogo"], ["0km", "/catalogo?condicion=0km"], ["Usados", "/catalogo?condicion=Usado"]]} />
            <FilterGroup title="Tipo" items={[["Auto", "/catalogo?tipo=Auto"], ["SUV", "/catalogo?tipo=SUV"], ["Pickup", "/catalogo?tipo=Pickup"]]} />
            <FilterGroup title="Marca" items={brands.map((brand) => [brand, `/catalogo?marca=${brand}`])} />
            <FilterGroup title="Orden" items={[["Destacados", "/catalogo"], ["Menor precio", "/catalogo?orden=menor-precio"], ["Menor kilometraje", "/catalogo?orden=menor-km"]]} />
          </div>
        </aside>

        <section>
          <div className="rounded-3xl bg-[#111318] p-6 text-white shadow-xl shadow-black/10">
            <p className="eyebrow">Catalogo</p>
            <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h1 className="text-4xl font-black leading-tight">Vehiculos publicados</h1>
                <p className="mt-2 max-w-xl text-white/62">{filtered.length} resultados con precio, datos clave y contacto directo.</p>
              </div>
              <p className="rounded-full border border-white/12 px-4 py-3 text-sm font-bold text-white/70">
                Stock actualizado
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((vehicle) => (
              <VehicleCard key={vehicle.slug} vehicle={vehicle} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function FilterGroup({ title, items }: { title: string; items: string[][] }) {
  return (
    <div>
      <h2 className="text-xs font-black uppercase tracking-[0.18em] text-black/40">{title}</h2>
      <div className="mt-2 grid gap-2">
        {items.map(([label, href]) => (
          <a key={`${title}-${label}`} href={href} className="focus-ring rounded-full bg-[#f5f2ec] px-3 py-2 text-sm font-bold text-black/65 transition hover:bg-[#ff6a00] hover:text-white">
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}
