"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Lock, User, Phone } from "lucide-react";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <main className="min-h-screen bg-white flex flex-col md:flex-row">
      {/* Left Side - Visual */}
      <div className="hidden md:flex md:w-1/2 bg-navy-950 relative overflow-hidden p-12 flex-col justify-between">
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-500 rounded-full blur-[120px]" />
        </div>
        
        <Link href="/" className="relative z-10 flex items-center text-white text-2xl font-black italic">
          <div className="w-8 h-8 bg-primary-600 rounded-lg mr-2 flex items-center justify-center text-white text-base non-italic">T</div>
          Terrefor
        </Link>

        <div className="relative z-10 space-y-6">
          <h1 className="text-5xl font-black text-white leading-tight">
            La plataforma más confiable para vender tu terreno.
          </h1>
          <p className="text-navy-200 text-lg max-w-md">
            Únete a miles de propietarios que ya están vendiendo con seguridad legal y rapidez.
          </p>
        </div>

        <div className="relative z-10 text-navy-400 text-sm">
          © 2026 Terrefor Marketplace. Todos los derechos reservados.
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8 md:p-16">
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-black text-navy-950">
              {isLogin ? "Bienvenido de nuevo" : "Crea tu cuenta"}
            </h2>
            <p className="text-navy-600">
              {isLogin 
                ? "¿Eres nuevo? " 
                : "¿Ya tienes cuenta? "}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-primary-600 font-bold hover:underline"
              >
                {isLogin ? "Regístrate aquí" : "Inicia sesión"}
              </button>
            </p>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            {!isLogin && (
              <>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-navy-800 uppercase tracking-wider ml-1">Nombre Completo</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input 
                      type="text" 
                      placeholder="Juan Pérez" 
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-navy-800 uppercase tracking-wider ml-1">Teléfono</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input 
                      type="tel" 
                      placeholder="+51 999 999 999" 
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-navy-800 uppercase tracking-wider ml-1">Correo Electrónico</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="email" 
                  placeholder="tu@correo.com" 
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-navy-800 uppercase tracking-wider ml-1">Contraseña</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none"
                />
              </div>
              {isLogin && (
                <div className="text-right">
                  <button className="text-xs font-bold text-primary-600 hover:underline">¿Olvidaste tu contraseña?</button>
                </div>
              )}
            </div>

            <button 
              type="submit"
              className="w-full bg-navy-950 hover:bg-navy-900 text-white font-bold py-4 rounded-2xl shadow-lg transition-all active:scale-95 mt-4"
            >
              {isLogin ? "Iniciar Sesión" : "Crear Cuenta"}
            </button>
          </form>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-gray-400 font-bold tracking-widest">O continúa con</span>
            </div>
          </div>

          <button className="w-full bg-white border border-gray-200 hover:bg-gray-50 text-navy-900 font-bold py-3 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-sm">
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4" />
            Google
          </button>
        </div>
      </div>
    </main>
  );
}
