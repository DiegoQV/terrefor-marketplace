"use client";

import { useState } from "react";
import { Search, MapPin, DollarSign, MoveHorizontal } from "lucide-react";

export default function SearchFilters() {
  const [location, setLocation] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [minArea, setMinArea] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Searching for:", { location, priceRange, minArea });
  };

  return (
    <form 
      onSubmit={handleSearch}
      className="bg-white/90 backdrop-blur-md p-4 md:p-6 rounded-3xl shadow-2xl border border-white/20 w-full max-w-5xl flex flex-col md:flex-row gap-4 items-end"
    >
      <div className="flex-1 w-full space-y-2">
        <label className="text-xs font-bold text-navy-800 uppercase tracking-wider ml-1">Ubicación</label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Distrito, Provincia..." 
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
      </div>

      <div className="w-full md:w-48 space-y-2">
        <label className="text-xs font-bold text-navy-800 uppercase tracking-wider ml-1">Presupuesto Máx</label>
        <div className="relative">
          <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <select 
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none appearance-none"
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
          >
            <option value="">Cualquier precio</option>
            <option value="50000">Hasta $50k</option>
            <option value="100000">Hasta $100k</option>
            <option value="200000">Hasta $200k</option>
            <option value="500000">Hasta $500k</option>
          </select>
        </div>
      </div>

      <div className="w-full md:w-48 space-y-2">
        <label className="text-xs font-bold text-navy-800 uppercase tracking-wider ml-1">Área Mínima (m²)</label>
        <div className="relative">
          <MoveHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="number" 
            placeholder="Ej. 120" 
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none"
            value={minArea}
            onChange={(e) => setMinArea(e.target.value)}
          />
        </div>
      </div>

      <button 
        type="submit"
        className="w-full md:w-auto bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 px-8 rounded-2xl shadow-lg shadow-primary-200 transition-all active:scale-95 flex items-center justify-center"
      >
        <Search className="w-5 h-5 mr-2" />
        Buscar
      </button>
    </form>
  );
}
