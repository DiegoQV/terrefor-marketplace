import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import LandStepperForm from "@/components/LandStepperForm";

export default function NewLandPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto mb-10">
        <Link 
          href="/dashboard" 
          className="inline-flex items-center gap-2 text-navy-600 font-bold hover:text-navy-950 transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Volver al Dashboard
        </Link>
        <h1 className="text-4xl md:text-5xl font-black text-navy-950">Publicar Nuevo Terreno</h1>
        <p className="text-navy-600 text-lg mt-2 font-medium">Completa los pasos para que tu terreno esté verificado y visible para miles de compradores.</p>
      </div>

      <LandStepperForm />
    </main>
  );
}
