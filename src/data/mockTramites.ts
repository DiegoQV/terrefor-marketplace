import { Property } from "./mockProperties";

export type Tramite = {
  id: string;
  terrenoId: string;
  terrenoTitulo: string;
  compradorName: string;
  vendedorName: string;
  faseActual: "VALIDACION_LEGAL" | "FIRMA_MINUTA" | "PAGO_IMPUESTOS" | "NOTARIA";
  precio: number;
  ultimaActualizacion: string;
  notas?: string;
};

export const MOCK_TRAMITES: Tramite[] = [
  {
    id: "TR-001",
    terrenoId: "1",
    terrenoTitulo: "Terreno Campestre en Oxapampa",
    compradorName: "Carlos Alva",
    vendedorName: "Juan Pérez",
    faseActual: "VALIDACION_LEGAL",
    precio: 45000,
    ultimaActualizacion: new Date().toISOString(),
    notas: "Esperando confirmación de copia literal."
  },
  {
    id: "TR-002",
    terrenoId: "2",
    terrenoTitulo: "Lote semi-urbano en Valle Sagrado",
    compradorName: "Maria Torres",
    vendedorName: "Juan Pérez",
    faseActual: "FIRMA_MINUTA",
    precio: 85000,
    ultimaActualizacion: new Date().toISOString(),
    notas: "Minuta enviada para revisión."
  }
];
