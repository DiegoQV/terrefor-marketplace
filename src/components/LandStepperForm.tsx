"use client";

import { useState } from "react";
import { 
  Building2, 
  MapPin, 
  Image as LucideImage, 
  ChevronRight, 
  ChevronLeft, 
  Check,
  Upload,
  FileIcon,
  Trash2,
  Droplets,
  Zap,
  Waves
} from "lucide-react";

export default function LandStepperForm() {
  const [step, setStep] = useState(1);
  const [files, setFiles] = useState<File[]>([]);
  const [pdf, setPdf] = useState<File | null>(null);

  const nextStep = () => setStep((s) => Math.min(s + 1, 3));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const steps = [
    { number: 1, label: "Datos Básicos", icon: Building2 },
    { number: 2, label: "Ubicación y Servicios", icon: MapPin },
    { number: 3, label: "Archivos", icon: LucideImage },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Stepper Header */}
      <div className="flex justify-between items-center mb-12 relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -z-10 -translate-y-1/2" />
        {steps.map((s) => (
          <div key={s.number} className="flex flex-col items-center gap-2">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 border-4 border-gray-50 ${
              step >= s.number ? "bg-primary-600 text-white shadow-lg shadow-primary-200" : "bg-white text-gray-400"
            }`}>
              {step > s.number ? <Check className="w-6 h-6" /> : <s.icon className="w-6 h-6" />}
            </div>
            <span className={`text-xs font-black uppercase tracking-wider ${
              step >= s.number ? "text-navy-950" : "text-gray-400"
            }`}>
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Form Content */}
      <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl shadow-navy-100/50 border border-gray-100 min-h-[500px] flex flex-col">
        
        {step === 1 && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
            <div className="space-y-1">
              <label className="text-xs font-bold text-navy-800 uppercase tracking-wider">Título de la Publicación</label>
              <input 
                type="text" 
                placeholder="Ej. Terreno con vista espectacular en Valle Sagrado" 
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-primary-500 transition-all text-lg font-medium"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-navy-800 uppercase tracking-wider">Descripción Detallada</label>
              <textarea 
                rows={4}
                placeholder="Cuéntanos los beneficios de tu terreno..." 
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-primary-500 transition-all text-lg"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-navy-800 uppercase tracking-wider">Precio en USD</label>
                <div className="relative">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 text-navy-400 font-bold">$</span>
                  <input 
                    type="number" 
                    placeholder="25,000" 
                    className="w-full pl-12 pr-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-primary-500 transition-all text-lg font-black"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-navy-800 uppercase tracking-wider">Área en m²</label>
                <input 
                  type="number" 
                  placeholder="300" 
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-primary-500 transition-all text-lg font-black"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-navy-800 uppercase tracking-wider">Región</label>
                <select className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-primary-500">
                  <option>Seleccionar...</option>
                  <option>Lima</option>
                  <option>Cusco</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-navy-800 uppercase tracking-wider">Provincia</label>
                <input type="text" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-primary-500" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-navy-800 uppercase tracking-wider">Distrito</label>
                <input type="text" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-primary-500" />
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold text-navy-800 uppercase tracking-wider">Servicios Disponibles</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { id: "agua", label: "Agua de Red", icon: Droplets, color: "text-blue-500" },
                  { id: "luz", label: "Energía Eléctrica", icon: Zap, color: "text-yellow-500" },
                  { id: "desague", label: "Sistema de Desagüe", icon: Waves, color: "text-cyan-500" },
                ].map((s) => (
                  <label key={s.id} className="relative group cursor-pointer">
                    <input type="checkbox" className="peer sr-only" />
                    <div className="p-6 rounded-3xl bg-gray-50 border-2 border-transparent peer-checked:border-primary-500 peer-checked:bg-primary-50 transition-all flex flex-col items-center gap-2">
                       <s.icon className={`w-8 h-8 ${s.color}`} />
                       <span className="font-bold text-navy-950 text-sm">{s.label}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-navy-800 uppercase tracking-wider">Estado Legal</label>
              <div className="flex gap-4">
                {["Saneado", "En Proceso", "Posesión"].map((item) => (
                  <label key={item} className="flex-1">
                    <input type="radio" name="legal" className="peer sr-only" />
                    <div className="py-3 text-center rounded-xl bg-gray-50 border-2 border-transparent peer-checked:border-navy-950 peer-checked:bg-navy-950 peer-checked:text-white font-bold transition-all cursor-pointer">
                      {item}
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
            <div className="space-y-4">
              <label className="text-xs font-bold text-navy-800 uppercase tracking-wider">Fotos del Terreno (Mín. 3)</label>
              <div className="border-4 border-dashed border-gray-100 rounded-[32px] p-12 flex flex-col items-center justify-center text-center transition-colors hover:border-primary-200 group">
                <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Upload className="w-10 h-10 text-primary-600" />
                </div>
                <p className="text-xl font-black text-navy-950">Arrastra tus fotos aquí</p>
                <p className="text-navy-500 font-medium">O haz clic para buscar en tu computadora</p>
                <p className="mt-2 text-xs text-gray-400 font-bold uppercase tracking-widest">JPG, PNG (Soporta múltiples)</p>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold text-navy-800 uppercase tracking-wider">Documento de Propiedad</label>
              <div className="p-6 rounded-3xl bg-navy-950 text-white flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                    <FileIcon className="w-6 h-6 text-primary-400" />
                  </div>
                  <div>
                    <p className="font-bold">Copia Literal o Título</p>
                    <p className="text-xs text-navy-400 font-bold uppercase tracking-wider">Formato PDF permitido</p>
                  </div>
                </div>
                <button className="bg-primary-600 hover:bg-primary-500 px-6 py-2 rounded-xl font-bold transition-all text-sm">
                  Subir PDF
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-auto pt-12 flex justify-between gap-4">
          <button 
            onClick={prevStep}
            disabled={step === 1}
            className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-black transition-all ${
              step === 1 ? "opacity-0 pointer-events-none" : "text-navy-950 hover:bg-gray-100"
            }`}
          >
            <ChevronLeft className="w-6 h-6" />
            Anterior
          </button>

          {step < 3 ? (
            <button 
              onClick={nextStep}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-navy-950 hover:bg-navy-900 text-white px-12 py-4 rounded-2xl font-black shadow-xl transition-all"
            >
              Siguiente Paso
              <ChevronRight className="w-6 h-6 text-primary-500" />
            </button>
          ) : (
            <button 
              className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-500 text-white px-12 py-4 rounded-2xl font-black shadow-xl shadow-primary-200 transition-all"
            >
              Publicar Terreno Ahora
              <Check className="w-6 h-6" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
