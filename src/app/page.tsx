"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Hero from "@/components/Hero";
import PropertyGrid from "@/components/PropertyGrid";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-white selection:bg-primary-100 selection:text-primary-900">
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/" className="text-2xl font-black text-navy-950 flex items-center">
            <div className="w-8 h-8 bg-primary-600 rounded-lg mr-2 flex items-center justify-center text-white text-base">T</div>
            Terrefor
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 font-bold text-navy-900">
            <Link href="/dashboard" className="hover:text-primary-600 transition-colors">Vender</Link>
            <Link href="/" className="hover:text-primary-600 transition-colors">Comprar</Link>
            <Link href="/admin/dashboard" className="hover:text-primary-600 transition-colors">Trámites locales</Link>
            <Link href="/auth" className="bg-navy-950 text-white px-6 py-2.5 rounded-xl hover:bg-navy-800 transition-all">Ingresar</Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-navy-950"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100 p-4 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <Link href="/dashboard" className="block font-bold text-navy-900 px-4 py-2 hover:bg-gray-50 rounded-xl" onClick={() => setIsMenuOpen(false)}>Vender</Link>
            <Link href="/" className="block font-bold text-navy-900 px-4 py-2 hover:bg-gray-50 rounded-xl" onClick={() => setIsMenuOpen(false)}>Comprar</Link>
            <Link href="/admin/dashboard" className="block font-bold text-navy-900 px-4 py-2 hover:bg-gray-50 rounded-xl" onClick={() => setIsMenuOpen(false)}>Trámites locales</Link>
            <Link 
              href="/auth" 
              className="block bg-navy-950 text-white text-center px-6 py-3 rounded-xl font-bold"
              onClick={() => setIsMenuOpen(false)}
            >
              Ingresar
            </Link>
          </div>
        )}
      </nav>

      <Hero />
      
      <PropertyGrid />

      <footer className="bg-navy-950 text-white py-20 px-4 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="text-3xl font-black">Terrefor</div>
            <p className="text-navy-200 max-w-sm leading-relaxed">
              La plataforma líder en Perú para la compra y venta de terrenos verificados. Seguridad, transparencia y eficiencia en un solo lugar.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Empresa</h4>
            <ul className="space-y-2 text-navy-300">
              <li><a href="#" className="hover:text-white transition-colors">Sobre nosotros</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-lg">Legal</h4>
            <ul className="space-y-2 text-navy-300">
              <li><a href="#" className="hover:text-white transition-colors">Términos de servicio</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacidad</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Estudio Legal</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/10 mt-16 pt-8 text-center text-navy-400 text-sm">
          © 2026 Terrefor Marketplace. Todos los derechos reservados.
        </div>
      </footer>
    </main>
  );
}
