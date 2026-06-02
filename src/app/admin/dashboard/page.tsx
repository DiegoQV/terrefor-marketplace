"use client";

import { useState } from "react";
import { 
  Users, 
  MapPin, 
  TrendingUp, 
  Search, 
  Filter,
  Download,
  ExternalLink,
  ShieldCheck,
  Clock,
  ArrowRight
} from "lucide-react";
import { MOCK_TRAMITES } from "@/data/mockTramites";

export default function AdminDashboard() {
  const [searchTerm, setSearchTerm] = useState("");

  const statusMap = {
    VALIDACION_LEGAL: { label: "Validación Legal", color: "bg-blue-100 text-blue-700", icon: ShieldCheck },
    FIRMA_MINUTA: { label: "Firma Minuta", color: "bg-orange-100 text-orange-700", icon: Clock },
    PAGO_IMPUESTOS: { label: "Pago Impuestos", color: "bg-purple-100 text-purple-700", icon: Clock },
    NOTARIA: { label: "Notaría", color: "bg-green-100 text-green-700", icon: ShieldCheck },
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Admin Top Nav */}
      <nav className="h-20 bg-navy-950 text-white px-8 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="text-xl font-black flex items-center">
            <div className="w-7 h-7 bg-primary-600 rounded-lg mr-2 flex items-center justify-center text-white text-sm">A</div>
            Admin Terrefor
          </div>
          <div className="h-6 w-px bg-white/20 mx-4" />
          <div className="flex gap-6 font-bold text-sm text-navy-300">
            <a href="#" className="text-white">Transacciones</a>
            <a href="#" className="hover:text-white transition-colors">Usuarios</a>
            <a href="#" className="hover:text-white transition-colors">Terrenos</a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-bold">Modo Administrador</p>
            <p className="text-xs text-navy-400">v1.2.0-stable</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-navy-800 border border-white/10 flex items-center justify-center">
            <Users className="w-5 h-5 text-navy-300" />
          </div>
        </div>
      </nav>

      <main className="p-8 max-w-[1600px] mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-black text-navy-950">Gestión de Transacciones</h1>
            <p className="text-navy-600">Monitoreo de trámites legales y coordinación notarial.</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2.5 rounded-xl font-bold text-sm shadow-sm hover:bg-gray-50 transition-all">
              <Download className="w-4 h-4" />
              Exportar Reporte
            </button>
            <button className="flex items-center gap-2 bg-primary-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-primary-200 transition-all">
              Actualizar Sistema
            </button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Buscar por comprador, vendedor o ID de trámite..." 
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-primary-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 rounded-xl font-bold text-sm text-navy-700">
            <Filter className="w-4 h-4" />
            Filtros Avanzados
          </button>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold text-navy-800 uppercase tracking-wider">ID Trámite</th>
                <th className="px-6 py-4 text-xs font-bold text-navy-800 uppercase tracking-wider">Propiedad</th>
                <th className="px-6 py-4 text-xs font-bold text-navy-800 uppercase tracking-wider">Comprador / Vendedor</th>
                <th className="px-6 py-4 text-xs font-bold text-navy-800 uppercase tracking-wider">Monto</th>
                <th className="px-6 py-4 text-xs font-bold text-navy-800 uppercase tracking-wider">Fase Actual</th>
                <th className="px-6 py-4 text-xs font-bold text-navy-800 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {MOCK_TRAMITES.map((tramite) => {
                const status = statusMap[tramite.faseActual];
                return (
                  <tr key={tramite.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 font-mono text-sm font-bold text-primary-600">{tramite.id}</td>
                    <td className="px-6 py-4">
                      <p className="font-bold text-navy-950">{tramite.terrenoTitulo}</p>
                      <p className="text-xs text-navy-400">Exp: {tramite.ultimaActualizacion.slice(0, 10)}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-navy-950 flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-blue-400" /> {tramite.compradorName}
                        </span>
                        <span className="text-sm font-medium text-navy-400 flex items-center gap-1 mt-1">
                          <span className="w-2 h-2 rounded-full bg-navy-200" /> {tramite.vendedorName}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-black text-navy-950">$ {tramite.precio.toLocaleString('en-US')}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ring-1 ring-inset ${status.color}`}>
                        <status.icon className="w-3.5 h-3.5" />
                        {status.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-navy-50 rounded-lg text-navy-600 transition-colors title='Ver Expediente'">
                          <ExternalLink className="w-5 h-5" />
                        </button>
                        <button className="bg-navy-950 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-navy-800 transition-all flex items-center gap-2">
                           Gestionar
                           <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Summary Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
           <div className="p-6 bg-navy-950 rounded-3xl text-white">
              <p className="text-navy-400 text-xs font-bold uppercase tracking-widest mb-1">Volumen Total</p>
              <p className="text-3xl font-black">$ 130,000</p>
              <p className="text-green-400 text-xs font-bold mt-2 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +12% este mes
              </p>
           </div>
           <div className="p-6 bg-white border border-gray-100 rounded-3xl shadow-sm">
              <p className="text-navy-400 text-xs font-bold uppercase tracking-widest mb-1">Trámites en Notaría</p>
              <p className="text-3xl font-black text-navy-950">08</p>
           </div>
           <div className="p-6 bg-white border border-gray-100 rounded-3xl shadow-sm">
              <p className="text-navy-400 text-xs font-bold uppercase tracking-widest mb-1">Días promedio cierre</p>
              <p className="text-3xl font-black text-navy-950">14 días</p>
           </div>
        </div>
      </main>
    </div>
  );
}
