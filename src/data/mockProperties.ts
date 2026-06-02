export type Property = {
  id: string;
  titulo: string;
  descripcion: string;
  precio: number;
  area: number;
  region: string;
  provincia: string;
  distrito: string;
  estado_legal: "SANEADO" | "EN_PROCESO" | "POSESION";
  tiene_agua: boolean;
  tiene_luz: boolean;
  tiene_desague: boolean;
  fotos: string[];
  documento_propiedad_url?: string;
  destacado: boolean;
  estado_publicacion: "PENDIENTE" | "APROBADO" | "VENDIDO";
};

export const MOCK_PROPERTIES: Property[] = [
  {
    id: "1",
    titulo: "Terreno Campestre en Oxapampa",
    descripcion: "Hermoso terreno rodeado de naturaleza, ideal para casa de campo o proyecto ecológico. Cuenta con vista panorámica y acceso directo a la carretera principal.",
    precio: 45000,
    area: 1200,
    region: "Pasco",
    provincia: "Oxapampa",
    distrito: "Oxapampa",
    estado_legal: "SANEADO",
    tiene_agua: true,
    tiene_luz: true,
    tiene_desague: false,
    fotos: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1000&auto=format&fit=crop"
    ],
    destacado: true,
    estado_publicacion: "APROBADO"
  },
  {
    id: "2",
    titulo: "Lote semi-urbano en Valle Sagrado",
    descripcion: "Terreno con excelente ubicación en el corazón del Valle Sagrado. Oportunidad única de inversión en zona de alta valorización.",
    precio: 85000,
    area: 500,
    region: "Cusco",
    provincia: "Urubamba",
    distrito: "Urubamba",
    estado_legal: "SANEADO",
    tiene_agua: true,
    tiene_luz: true,
    tiene_desague: true,
    fotos: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000&auto=format&fit=crop"
    ],
    destacado: true,
    estado_publicacion: "APROBADO"
  },
  {
    id: "3",
    titulo: "Amplio terreno para cultivo en Ica",
    descripcion: "Terreno fértil ideal para agroindustria. Cerca a proyectos agroexportadores consolidados.",
    precio: 120000,
    area: 10000,
    region: "Ica",
    provincia: "Ica",
    distrito: "Parcona",
    estado_legal: "EN_PROCESO",
    tiene_agua: true,
    tiene_luz: false,
    tiene_desague: false,
    fotos: [
      "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=1000&auto=format&fit=crop"
    ],
    destacado: false,
    estado_publicacion: "APROBADO"
  },
  {
    id: "4",
    titulo: "Terreno de Playa en Máncora",
    descripcion: "Primera fila con acceso directo a la playa. El mejor lugar para construir tu casa de verano o un hotel boutique.",
    precio: 150000,
    area: 800,
    region: "Piura",
    provincia: "Talara",
    distrito: "Máncora",
    estado_legal: "POSESION",
    tiene_agua: true,
    tiene_luz: true,
    tiene_desague: true,
    fotos: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop"
    ],
    destacado: true,
    estado_publicacion: "APROBADO"
  }
];
