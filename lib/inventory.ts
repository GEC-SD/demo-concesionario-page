export type Vehicle = {
  slug: string;
  condition: "0km" | "Usado";
  type: "Auto" | "Pickup" | "SUV";
  brand: string;
  model: string;
  version: string;
  year: number;
  km: number;
  price: number;
  currency: "ARS" | "USD";
  fuel: "Nafta" | "Diesel" | "Hibrido" | "Electrico";
  transmission: "Manual" | "Automatico";
  color: string;
  city: string;
  branch: string;
  badge?: string;
  featured?: boolean;
  images: string[];
  specs: Record<string, string>;
  equipment: string[];
};

export const branches = [
  {
    name: "Casa Central",
    city: "Cordoba",
    address: "Av. Colon 3820",
    phone: "0810-555-2026",
    schedule: "Lun a Vie 9 a 18 hs / Sab 9 a 13 hs",
  },
  {
    name: "Usados Seleccionados",
    city: "Villa Maria",
    address: "Bv. Sarmiento 1180",
    phone: "0353-555-0144",
    schedule: "Lun a Vie 9 a 18 hs",
  },
  {
    name: "Pickups & Empresas",
    city: "Rio Cuarto",
    address: "Ruta A005 km 4",
    phone: "0358-555-7780",
    schedule: "Lun a Sab 9 a 19 hs",
  },
];

export const vehicles: Vehicle[] = [
  {
    slug: "toyota-corolla-cross-xei-hibrida-2025",
    condition: "0km",
    type: "SUV",
    brand: "Toyota",
    model: "Corolla Cross",
    version: "XEI Hybrid e-CVT",
    year: 2025,
    km: 0,
    price: 44200000,
    currency: "ARS",
    fuel: "Hibrido",
    transmission: "Automatico",
    color: "Gris Mercurio",
    city: "Cordoba",
    branch: "Casa Central",
    badge: "Entrega inmediata",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1400&q=80",
    ],
    specs: {
      Motor: "1.8 hibrido",
      Potencia: "122 cv combinados",
      Traccion: "Delantera",
      Baul: "440 litros",
      Consumo: "4,8 l/100 km mixto",
      Garantia: "5 anos o 150.000 km",
    },
    equipment: [
      "Toyota Safety Sense",
      "Pantalla tactil de 10 pulgadas",
      "Camara de retroceso",
      "Control crucero adaptativo",
      "Climatizador automatico",
    ],
  },
  {
    slug: "volkswagen-amarok-v6-extreme-2024",
    condition: "Usado",
    type: "Pickup",
    brand: "Volkswagen",
    model: "Amarok",
    version: "V6 Extreme 4Motion AT",
    year: 2024,
    km: 18800,
    price: 51200000,
    currency: "ARS",
    fuel: "Diesel",
    transmission: "Automatico",
    color: "Negro Profundo",
    city: "Rio Cuarto",
    branch: "Pickups & Empresas",
    badge: "Oportunidad",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80",
    ],
    specs: {
      Motor: "3.0 V6 TDI",
      Potencia: "258 cv",
      Traccion: "4x4 integral",
      Caja: "Automatica 8 marchas",
      Carga: "1041 kg",
      Historial: "Service oficial registrado",
    },
    equipment: [
      "Tapizado de cuero",
      "Asientos electricos",
      "Sensores delanteros y traseros",
      "Llantas 20 pulgadas",
      "Control de descenso",
    ],
  },
  {
    slug: "fiat-cronos-drive-13-2023",
    condition: "Usado",
    type: "Auto",
    brand: "Fiat",
    model: "Cronos",
    version: "Drive 1.3 GSE",
    year: 2023,
    km: 30200,
    price: 18400000,
    currency: "ARS",
    fuel: "Nafta",
    transmission: "Manual",
    color: "Blanco Banchisa",
    city: "Villa Maria",
    branch: "Usados Seleccionados",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=1400&q=80",
    ],
    specs: {
      Motor: "1.3 Firefly",
      Potencia: "99 cv",
      Direccion: "Electrica",
      Baul: "525 litros",
      Seguridad: "ABS + ESP",
      Origen: "Primera mano",
    },
    equipment: [
      "Pantalla multimedia",
      "Bluetooth",
      "Levantavidrios electricos",
      "Control de estabilidad",
      "Aire acondicionado",
    ],
  },
  {
    slug: "peugeot-208-allure-at-2025",
    condition: "0km",
    type: "Auto",
    brand: "Peugeot",
    model: "208",
    version: "Allure Tiptronic",
    year: 2025,
    km: 0,
    price: 29900000,
    currency: "ARS",
    fuel: "Nafta",
    transmission: "Automatico",
    color: "Azul Quasar",
    city: "Cordoba",
    branch: "Casa Central",
    badge: "Plan 70/30",
    images: [
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1400&q=80",
    ],
    specs: {
      Motor: "1.6 VTi",
      Potencia: "115 cv",
      Caja: "Automatica 6 marchas",
      Pantalla: "10 pulgadas",
      Seguridad: "6 airbags",
      Garantia: "3 anos o 100.000 km",
    },
    equipment: [
      "i-Cockpit 3D",
      "Climatizador",
      "Camara 180 grados",
      "Llantas de aleacion",
      "Sensores de estacionamiento",
    ],
  },
  {
    slug: "nissan-frontier-pro4x-2024",
    condition: "Usado",
    type: "Pickup",
    brand: "Nissan",
    model: "Frontier",
    version: "PRO-4X AT 4x4",
    year: 2024,
    km: 12600,
    price: 48600000,
    currency: "ARS",
    fuel: "Diesel",
    transmission: "Automatico",
    color: "Rojo Perlado",
    city: "Rio Cuarto",
    branch: "Pickups & Empresas",
    badge: "Verificada",
    images: [
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1532974297617-c0f05fe48bff?auto=format&fit=crop&w=1400&q=80",
    ],
    specs: {
      Motor: "2.3 biturbo",
      Potencia: "190 cv",
      Traccion: "4x4",
      Caja: "Automatica 7 marchas",
      Carga: "1000 kg",
      Remolque: "3500 kg",
    },
    equipment: [
      "Bloqueo diferencial",
      "Camara 360",
      "Asistente off-road",
      "Tapizado premium",
      "Alerta punto ciego",
    ],
  },
  {
    slug: "renault-kardian-evolution-2025",
    condition: "0km",
    type: "SUV",
    brand: "Renault",
    model: "Kardian",
    version: "Evolution TCe",
    year: 2025,
    km: 0,
    price: 31200000,
    currency: "ARS",
    fuel: "Nafta",
    transmission: "Automatico",
    color: "Naranja Energy",
    city: "Cordoba",
    branch: "Casa Central",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1400&q=80",
    ],
    specs: {
      Motor: "1.0 turbo",
      Potencia: "120 cv",
      Caja: "EDC doble embrague",
      Despeje: "209 mm",
      Pantalla: "8 pulgadas",
      Garantia: "3 anos o 100.000 km",
    },
    equipment: [
      "Freno de mano electrico",
      "Modo Eco",
      "Keyless entry",
      "Control crucero",
      "Sensor de lluvia",
    ],
  },
];

export const brands = Array.from(new Set(vehicles.map((vehicle) => vehicle.brand)));

export function formatPrice(vehicle: Pick<Vehicle, "currency" | "price">) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: vehicle.currency,
    maximumFractionDigits: 0,
  }).format(vehicle.price);
}

export function getVehicle(slug: string) {
  return vehicles.find((vehicle) => vehicle.slug === slug);
}

export function getRelated(vehicle: Vehicle) {
  return vehicles
    .filter((item) => item.slug !== vehicle.slug)
    .filter((item) => item.type === vehicle.type || item.price <= vehicle.price * 1.2)
    .slice(0, 3);
}
