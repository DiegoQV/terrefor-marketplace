"use client";

import Image from "next/image";
import Link from "next/link";
import { Property } from "@/data/mockProperties";
import { MapPin, Maximize, Droplets, Zap, Trash2 } from "lucide-react";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const statusColors = {
    SANEADO: "bg-green-100 text-green-700 border-green-200",
    EN_PROCESO: "bg-orange-100 text-orange-700 border-orange-200",
    POSESION: "bg-blue-100 text-blue-700 border-blue-200",
  };

  const statusLabels = {
    SANEADO: "Inscrito en SUNARP",
    EN_PROCESO: "En Proceso",
    POSESION: "Posesión",
  };

  return (
    <Link href={`/terrenos/${property.id}`} className="group h-full">
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full flex flex-col">
        {/* Image Container */}
        <div className="relative h-56 w-full overflow-hidden">
          <Image
            src={property.fotos[0]}
            alt={property.titulo}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusColors[property.estado_legal]}`}>
              {statusLabels[property.estado_legal]}
            </span>
          </div>
          {property.destacado && (
            <div className="absolute top-4 right-4 bg-navy-600 text-white px-3 py-1 rounded-full text-xs font-bold">
              Destacado
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-gray-900 line-clamp-1 group-hover:text-primary-600 transition-colors">
              {property.titulo}
            </h3>
          </div>
          
          <p className="text-navy-500 flex items-center text-sm mb-4">
            <MapPin className="w-4 h-4 mr-1 shrink-0" />
            {property.distrito}, {property.provincia}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-5">
            <div className="flex items-center text-gray-600">
              <Maximize className="w-4 h-4 mr-2 text-primary-500" />
              <span className="text-sm font-medium">{property.area} m²</span>
            </div>
            <div className="flex items-center text-gray-600">
              <div className="flex -space-x-1">
                {property.tiene_agua && <Droplets className="w-4 h-4 text-primary-500" />}
                {property.tiene_luz && <Zap className="w-4 h-4 text-yellow-500 ml-1" />}
              </div>
              <span className="text-sm font-medium ml-2">Servicios</span>
            </div>
          </div>

          <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between items-center">
            <div className="text-2xl font-black text-navy-900">
              <span className="text-sm font-medium mr-1 uppercase text-gray-500">USD</span>
              {property.precio.toLocaleString('en-US')}
            </div>
            <div className="bg-primary-50 text-primary-600 p-2 rounded-lg group-hover:bg-primary-600 group-hover:text-white transition-colors">
              <span className="text-sm font-bold">Ver más</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
