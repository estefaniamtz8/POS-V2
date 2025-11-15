"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) router.push("/login");
  }, [router]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 text-gray-800">
      <h1 className="text-4xl font-bold mb-4">Bienvenido al Panel Principal 🍽️</h1>
      <p className="text-lg text-gray-600 mb-8">Selecciona una de las opciones para tu restaurante:</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <a href="#" className="rounded-xl bg-white p-6 shadow-md hover:shadow-lg transition">
          <h3 className="font-semibold text-xl mb-2">📊 Analytics</h3>
          <p className="text-gray-500 text-sm">Visualiza estadísticas y ventas.</p>
        </a>
        <a href="#" className="rounded-xl bg-white p-6 shadow-md hover:shadow-lg transition">
          <h3 className="font-semibold text-xl mb-2">📋 Menú</h3>
          <p className="text-gray-500 text-sm">Gestiona tus platillos y precios.</p>
        </a>
        <a href="#" className="rounded-xl bg-white p-6 shadow-md hover:shadow-lg transition">
          <h3 className="font-semibold text-xl mb-2">🧾 Reportes</h3>
          <p className="text-gray-500 text-sm">Descarga o imprime tus reportes.</p>
        </a>
      </div>
    </main>
  );
}
