"use client";

import Link from "next/link";
import { 
  LayoutDashboard, 
  Plus, 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  FileText,
  User,
  LogOut,
  ChevronRight
} from "lucide-react";
import { MOCK_PROPERTIES } from "@/data/mockProperties";

export default function SellerDashboard() {
  // Simulating seller properties (filtering first 2 from mock)
  const myProperties = MOCK_PROPERTIES.slice(0, 2);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-navy-950 text-white flex flex-col fixed h-full">
        <div className="p-8">
          <div className="text-2xl font-black italic flex items-center">
            <div className="w-8 h-8 bg-primary-600 rounded-lg mr-2 flex items-center justify-center text-white text-base non-italic">T</div>
            Terrefor
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 bg-primary-600/10 text-primary-400 px-4 py-3 rounded-xl font-bold">
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </Link>
          <Link href="/dashboard/mis-terrenos" className="flex items-center gap-3 text-navy-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl font-bold transition-all">
            <MapPin className="w-5 h-5" />
            Mis Terrenos
          </Link>
          <Link href="/dashboard/tramites" className="flex items-center gap-3 text-navy-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl font-bold transition-all">
            <Clock className="w-5 h-5" />
            Trámites
          </Link>
          <Link href="/dashboard/mensajes" className="flex items-center gap-3 text-navy-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl font-bold transition-all">
            <FileText className="w-5 h-5" />
            Mensajes
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center font-bold">JP</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate text-white">Juan Pérez</p>
              <p className="text-xs text-navy-400 truncate">Vendedor Premium</p>
            </div>
          </div>
          <button className="w-full flex items-center gap-3 text-red-400 hover:bg-red-400/10 px-4 py-3 rounded-xl font-bold transition-all">
            <LogOut className="w-5 h-5" />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 p-8">
        <header className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-4xl font-black text-navy-950">Panel de Control</h1>
            <p className="text-navy-600 font-medium">Gestiona tus publicaciones y ventas hoy.</p>
          </div>
          <Link 
            href="/dashboard/nuevo-terreno"
            className="bg-primary-600 hover:bg-primary-500 text-white font-black py-4 px-8 rounded-2xl shadow-lg shadow-primary-200 transition-all flex items-center gap-2"
          >
            <Plus className="w-6 h-6" />
            Publicar Terreno
          </Link>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-2">
            <p className="text-sm font-bold text-gray-500 uppercase">Activos</p>
            <div className="text-4xl font-black text-navy-950">02</div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-2">
            <p className="text-sm font-bold text-gray-500 uppercase">En Trámite</p>
            <div className="text-4xl font-black text-navy-950">01</div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-2">
            <p className="text-sm font-bold text-gray-500 uppercase">Vendidos</p>
            <div className="text-4xl font-black text-navy-950">04</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Properties List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black text-navy-950">Mis Publicaciones</h2>
              <button className="text-primary-600 font-bold hover:underline">Ver todas</button>
            </div>

            <div className="space-y-4">
              {myProperties.map((prop) => (
                <div key={prop.id} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-6 group hover:shadow-md transition-all">
                  <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                    <img src={prop.fotos[0]} alt={prop.titulo} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="bg-green-50 text-green-600 text-[10px] font-black uppercase px-2 py-0.5 rounded-full border border-green-100">Activo</span>
                      <span className="text-navy-400 text-xs font-bold">{prop.distrito}</span>
                    </div>
                    <h3 className="text-lg font-black text-navy-950 truncate">{prop.titulo}</h3>
                    <p className="text-navy-600 font-bold">$ {prop.precio.toLocaleString('en-US')}</p>
                  </div>
                  <button className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <ChevronRight className="w-6 h-6 text-navy-900" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Activity/Notifications */}
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-navy-950">Estado de Trámites</h2>
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-6">
              {[
                { label: "Validación Legal", status: "completed", desc: "Terreno en Oxapampa" },
                { label: "Firma de Minuta", status: "pending", desc: "Terreno en Valle Sagrado" },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    {item.status === "completed" 
                      ? <CheckCircle className="w-6 h-6 text-green-500" />
                      : <Clock className="w-6 h-6 text-orange-400" />
                    }
                  </div>
                  <div>
                    <p className="font-black text-navy-950">{item.label}</p>
                    <p className="text-sm text-navy-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
