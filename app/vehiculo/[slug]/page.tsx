import { notFound } from "next/navigation";
import { ContactPanel } from "@/app/components/ContactPanel";
import { Footer } from "@/app/components/Footer";
import { Gallery } from "@/app/components/Gallery";
import { Header } from "@/app/components/Header";
import { VehicleCard } from "@/app/components/VehicleCard";
import { formatPrice, getRelated, getVehicle, vehicles } from "@/lib/inventory";

export function generateStaticParams() {
  return vehicles.map((vehicle) => ({ slug: vehicle.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vehicle = getVehicle(slug);

  if (!vehicle) return {};

  return {
    title: `${vehicle.brand} ${vehicle.model} ${vehicle.version} | Grupo Cima`,
    description: `${vehicle.condition} ${vehicle.year}, ${vehicle.km.toLocaleString("es-AR")} km, ${formatPrice(vehicle)}.`,
    openGraph: {
      images: [vehicle.images[0]],
    },
  };
}

export default async function VehiclePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vehicle = getVehicle(slug);

  if (!vehicle) notFound();

  const related = getRelated(vehicle);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    name: `${vehicle.brand} ${vehicle.model} ${vehicle.version}`,
    brand: vehicle.brand,
    model: vehicle.model,
    vehicleModelDate: vehicle.year,
    mileageFromOdometer: {
      "@type": "QuantitativeValue",
      value: vehicle.km,
      unitCode: "KMT",
    },
    offers: {
      "@type": "Offer",
      price: vehicle.price,
      priceCurrency: vehicle.currency,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <Header />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <section className="bg-[#111318] py-10 text-white">
          <div className="container-shell">
            <p className="eyebrow">
              {vehicle.condition} / {vehicle.type} / {vehicle.city}
            </p>
            <div className="mt-3 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-6xl">
                  {vehicle.brand} {vehicle.model}
                </h1>
                <p className="mt-2 text-xl font-semibold text-white/65">{vehicle.version}</p>
              </div>
              <p className="rounded-full border border-white/14 px-4 py-3 text-sm font-bold text-white/70">
                {vehicle.branch}
              </p>
            </div>
          </div>
        </section>

        <section className="container-shell grid gap-8 py-8 lg:grid-cols-[1fr_23.75rem]">
          <div>
            <Gallery images={vehicle.images} title={`${vehicle.brand} ${vehicle.model}`} />

            <div className="panel mt-8 grid gap-4 p-5 md:grid-cols-4">
              {[
                ["Ano", String(vehicle.year)],
                ["Km", vehicle.km.toLocaleString("es-AR")],
                ["Combustible", vehicle.fuel],
                ["Caja", vehicle.transmission],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-[#f8f6f1] p-4">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-black/35">{label}</p>
                  <p className="mt-1 text-lg font-black text-[#111318]">{value}</p>
                </div>
              ))}
            </div>

            <section className="panel mt-8 p-6">
              <h2 className="text-3xl font-black">Ficha tecnica</h2>
              <div className="mt-5 grid gap-x-8 md:grid-cols-2">
                {Object.entries(vehicle.specs).map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 border-b border-black/8 py-3">
                    <span className="font-bold text-black/45">{label}</span>
                    <span className="text-right font-black">{value}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="panel mt-8 p-6">
              <h2 className="text-3xl font-black">Equipamiento</h2>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {vehicle.equipment.map((item) => (
                  <p key={item} className="rounded-2xl bg-[#f5f2ec] px-4 py-3 font-bold text-black/70">
                    {item}
                  </p>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-5 lg:sticky lg:top-24 lg:h-max">
            <div className="rounded-3xl bg-[#ff6a00] p-6 text-white shadow-2xl shadow-[#ff6a00]/18">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-white/72">Precio publicado</p>
              <p className="mt-2 text-4xl font-black">{formatPrice(vehicle)}</p>
              <p className="mt-4 text-sm font-bold leading-6 text-white/84">
                Financiacion sugerida hasta 72 meses. Aceptamos usado como parte de pago.
              </p>
            </div>
            <ContactPanel vehicle={vehicle} />
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="container-shell">
            <h2 className="text-3xl font-black">Vehiculos relacionados</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <VehicleCard key={item.slug} vehicle={item} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
