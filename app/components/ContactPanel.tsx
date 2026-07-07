import { branches, Vehicle } from "@/lib/inventory";

export function ContactPanel({ vehicle }: { vehicle?: Vehicle }) {
  const message = vehicle
    ? `Hola, quiero consultar por ${vehicle.brand} ${vehicle.model} ${vehicle.version}`
    : "Hola, quiero asesoramiento para elegir un vehiculo";

  return (
    <aside className="panel p-5">
      <p className="eyebrow">Asesoramiento</p>
      <h2 className="mt-2 text-2xl font-black leading-tight text-[#111318]">Te contactamos en menos de 24 hs</h2>
      <form className="mt-5 grid gap-3">
        <input className="field" placeholder="Nombre y apellido" />
        <input className="field" placeholder="Telefono" />
        <input className="field" placeholder="Email" />
        <select className="field" defaultValue="">
          <option value="" disabled>
            Sucursal preferida
          </option>
          {branches.map((branch) => (
            <option key={branch.name}>{branch.city} - {branch.name}</option>
          ))}
        </select>
        <button className="btn-primary focus-ring w-full">
          Solicitar contacto
        </button>
      </form>
      <a
        className="btn-ghost focus-ring mt-3 w-full"
        href={`https://wa.me/5493515552026?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noreferrer"
      >
        Consultar por WhatsApp
      </a>
    </aside>
  );
}
