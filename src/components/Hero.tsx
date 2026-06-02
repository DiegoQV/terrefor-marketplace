import SearchFilters from "./SearchFilters";

export default function Hero() {
  return (
    <section className="relative min-h-[80vh] flex flex-col items-center justify-center pt-20 px-4 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary-100 rounded-full blur-[120px] opacity-60 animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-navy-100 rounded-full blur-[120px] opacity-50" />
      </div>

      <div className="max-w-4xl text-center space-y-6 mb-12">
        <div className="inline-block px-4 py-1.5 rounded-full bg-primary-50 border border-primary-100 text-primary-700 text-sm font-bold tracking-tight mb-4 animate-fade-in">
          ✨ Tu futuro comienza con una buena base
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-navy-950 leading-[1.1] tracking-tight">
          Encuentra el terreno <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-navy-600">
            perfecto para tu inversión
          </span>
        </h1>
        <p className="text-lg md:text-xl text-navy-700/80 max-w-2xl mx-auto font-medium">
          Dile adiós a la incertidumbre. Te conectamos con los mejores terrenos saneados y verificados legalmente en todo el país.
        </p>
      </div>

      <SearchFilters />

      <div className="mt-12 flex items-center gap-8 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
        <div className="font-bold text-navy-900 border-r pr-8 border-gray-200">CONFIADO POR</div>
        <div className="text-xl font-black tracking-tighter">SUNARP</div>
        <div className="text-xl font-black tracking-tighter">BANCO BCP</div>
        <div className="text-xl font-black tracking-tighter">NOTARÍA RIVA</div>
      </div>
    </section>
  );
}
