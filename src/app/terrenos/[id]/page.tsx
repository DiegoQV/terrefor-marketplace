"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MOCK_PROPERTIES } from "@/data/mockProperties";
import { MapPin, Maximize, Droplets, Zap, ShieldCheck, ChevronLeft, Phone, FileText } from "lucide-react";

export default function PropertyDetail() {
  const params = useParams();
  const id = params.id as string;
  const property = MOCK_PROPERTIES.find((p) => p.id === id);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-navy-950 mb-4">Terreno no encontrado</h1>
          <Link href="/" className="text-primary-600 font-bold hover:underline">Volver al inicio</Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white pb-32">
      {/* Navigation */}
      <nav className="h-20 flex items-center px-4 md:px-8 border-b border-gray-100 sticky top-0 bg-white/80 backdrop-blur-md z-40">
        <Link href="/" className="flex items-center text-navy-900 font-bold hover:text-primary-600 transition-colors">
          <ChevronLeft className="w-5 h-5 mr-1" />
          Volver al catálogo
        </Link>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
          <div className="space-y-2">
            <div className="flex gap-2">
              <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                {property.estado_legal}
              </span>
              {property.destacado && (
                <span className="bg-navy-900 text-white px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  Destacado
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-navy-950">{property.titulo}</h1>
            <p className="text-xl text-navy-600 flex items-center font-medium">
              <MapPin className="w-5 h-5 mr-2 text-primary-500" />
              {property.distrito}, {property.provincia}, {property.region}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Precio Total</p>
            <p className="text-5xl font-black text-navy-950">
              <span className="text-2xl font-bold mr-1">$</span>
              {property.precio.toLocaleString('en-US')}
            </p>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12 rounded-3xl overflow-hidden h-[400px] md:h-[600px]">
          <div className="md:col-span-3 relative h-full">
            <Image 
              src={property.fotos[0]} 
              alt={property.titulo} 
              fill 
              className="object-cover"
              priority
            />
          </div>
          <div className="hidden md:flex flex-col gap-4 h-full">
            <div className="relative flex-1">
              <Image 
                src={property.fotos[1] || property.fotos[0]} 
                alt="Second view" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="relative flex-1 bg-navy-100 flex items-center justify-center group overflow-hidden">
                <Image 
                    src={property.fotos[0]} 
                    alt="Gallery view" 
                    fill 
                    className="object-cover opacity-60 group-hover:scale-110 transition-transform"
                />
                <span className="relative z-10 text-navy-950 font-black text-lg">+ Ver todas</span>
            </div>
          </div>
        </div>

        {/* Main Content Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            {/* Highlights */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl bg-gray-50 border border-gray-100">
              <div className="space-y-1">
                <div className="text-primary-600 mb-2"><Maximize className="w-6 h-6" /></div>
                <p className="text-xs font-bold text-gray-500 uppercase">Área Total</p>
                <p className="text-lg font-black text-navy-950">{property.area} m²</p>
              </div>
              <div className="space-y-1">
                <div className={property.tiene_agua ? "text-primary-600 mb-2" : "text-gray-300 mb-2"}><Droplets className="w-6 h-6" /></div>
                <p className="text-xs font-bold text-gray-500 uppercase">Agua</p>
                <p className="text-lg font-black text-navy-950">{property.tiene_agua ? "Disponible" : "No"}</p>
              </div>
              <div className="space-y-1">
                <div className={property.tiene_luz ? "text-yellow-500 mb-2" : "text-gray-300 mb-2"}><Zap className="w-6 h-6" /></div>
                <p className="text-xs font-bold text-gray-500 uppercase">Luz</p>
                <p className="text-lg font-black text-navy-950">{property.tiene_luz ? "Disponible" : "No"}</p>
              </div>
              <div className="space-y-1">
                <div className="text-primary-600 mb-2"><ShieldCheck className="w-6 h-6" /></div>
                <p className="text-xs font-bold text-gray-500 uppercase">Legal</p>
                <p className="text-lg font-black text-navy-950">Verificado</p>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <h3 className="text-3xl font-black text-navy-950">Descripción</h3>
              <p className="text-xl text-navy-800/80 leading-relaxed">
                {property.descripcion}
              </p>
            </div>

            {/* Map Placeholder */}
            <div className="space-y-6">
              <h3 className="text-3xl font-black text-navy-950">Ubicación</h3>
              <div className="w-full h-[400px] rounded-3xl bg-gray-100 border-2 border-dashed border-gray-200 flex items-center justify-center flex-col text-gray-400">
                <MapPin className="w-12 h-12 mb-2" />
                <p className="font-bold">Mapa interactivo no disponible (Simulación)</p>
                <p className="text-sm">{property.distrito}, {property.provincia}</p>
              </div>
            </div>
          </div>

          {/* Floating Actions Sidebar (Simulated) */}
          <div className="space-y-6">
            <div className="sticky top-28 p-8 rounded-3xl bg-navy-950 text-white shadow-2xl space-y-8">
                <div className="space-y-2">
                    <p className="text-navy-300 font-bold uppercase text-xs tracking-widest">Inversión Recomendada</p>
                    <div className="text-4xl font-black">$ {property.precio.toLocaleString('en-US')}</div>
                </div>

                <div className="space-y-4">
                    <button className="w-full py-5 bg-primary-600 hover:bg-primary-500 text-white rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3">
                        <Phone className="w-6 h-6" />
                        Contactar WhatsApp
                    </button>
                    <button className="w-full py-5 bg-white text-navy-950 hover:bg-navy-50 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3 border-2 border-white">
                        <FileText className="w-6 h-6" />
                        Estudio Legal Gratis
                    </button>
                </div>

                <div className="pt-6 border-t border-white/10 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-black">VQ</div>
                    <div>
                        <p className="font-bold">Valeria Quiroz</p>
                        <p className="text-sm text-navy-400">Asesora Inmobiliaria</p>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
