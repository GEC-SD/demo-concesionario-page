import Link from "next/link";
import { formatPrice, Vehicle } from "@/lib/inventory";

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const cuota = Math.round(vehicle.price / 72);

  return (
    <article className="group overflow-hidden rounded-3xl border border-black/8 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/10">
      <Link href={`/vehiculo/${vehicle.slug}`} className="focus-ring block">
        <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
          <img
            src={vehicle.images[0]}
            alt={`${vehicle.brand} ${vehicle.model}`}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#111318] px-3 py-1.5 text-[0.68rem] font-black uppercase tracking-wide text-white">
              {vehicle.condition}
            </span>
            {vehicle.badge ? (
              <span className="rounded-full bg-[#ff6a00] px-3 py-1.5 text-[0.68rem] font-black uppercase tracking-wide text-white">
                {vehicle.badge}
              </span>
            ) : null}
          </div>
        </div>
        <div className="p-5">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#ff6a00]">{vehicle.type}</p>
          <h3 className="mt-2 text-xl font-black leading-tight text-[#111318]">
            {vehicle.brand} {vehicle.model}
          </h3>
          <p className="mt-1 min-h-6 text-sm font-semibold text-black/55">{vehicle.version}</p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-xs font-bold text-black/58">
            <span className="rounded-full bg-black/[0.04] px-3 py-2 text-center">{vehicle.year}</span>
            <span className="rounded-full bg-black/[0.04] px-3 py-2 text-center">{vehicle.km.toLocaleString("es-AR")} km</span>
            <span className="rounded-full bg-black/[0.04] px-3 py-2 text-center">{vehicle.transmission}</span>
          </div>
          <div className="mt-5 flex items-end justify-between gap-4 border-t border-black/8 pt-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-black/40">Precio</p>
              <p className="text-2xl font-black text-[#111318]">{formatPrice(vehicle)}</p>
            </div>
            <p className="rounded-2xl bg-[#f5f2ec] px-3 py-2 text-right text-xs font-bold text-black/55">
              Cuota desde
              <span className="block text-[#111318]">${cuota.toLocaleString("es-AR")}</span>
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}
