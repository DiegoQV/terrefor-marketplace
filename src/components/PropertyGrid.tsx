import PropertyCard from "./PropertyCard";
import { MOCK_PROPERTIES } from "@/data/mockProperties";

export default function PropertyGrid() {
  const featuredProperties = MOCK_PROPERTIES.filter(p => p.destacado);

  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="space-y-2">
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-primary-600">Catálogo Exclusivo</h2>
          <h3 className="text-4xl md:text-5xl font-black text-navy-950">Terrenos Destacados</h3>
          <p className="text-navy-700/60 font-medium max-w-md">
            Seleccionamos cuidadosamente las mejores oportunidades del mercado por su ubicación y seguridad legal.
          </p>
        </div>
        <button className="bg-navy-950 text-white px-8 py-4 rounded-2xl font-bold hover:bg-navy-800 transition-all flex items-center group">
          Ver todo el catálogo
          <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredProperties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}
