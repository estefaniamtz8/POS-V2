"use client";
import { useRouter } from "next/navigation";
import { ChartBarIcon, ClipboardDocumentListIcon, CurrencyDollarIcon } from "@heroicons/react/24/outline";

export default function DashboardPage() {
  const router = useRouter();

  const modules = [
    {
      name: "Cajas",
      description: "Estadísticas detalladas de ventas y rendimiento.",
      color: "bg-blue-500",
      path: "/dashboard/caja",
      icon: <ChartBarIcon className="w-10 h-10 text-blue-600" />,
    },
    {
      name: "🍽️ Cocina",
      description: "Gestión de platillos, precios y disponibilidad.",
      color: "bg-green-500",
      path: "/dashboard/kitchen",
      icon: <ClipboardDocumentListIcon className="w-10 h-10 text-green-600" />,
    },
    {
      name: "🧾 Reportes",
      description: "Descarga reportes y analiza ingresos por periodo.",
      color: "bg-yellow-500",
      path: "/dashboard/analytics",
      icon: <CurrencyDollarIcon className="w-10 h-10 text-yellow-600" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex flex-col items-center py-12 px-4">
      <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
        Panel Principal
      </h1>
      <p className="text-gray-600 mb-12 text-center max-w-2xl">
        Accede a los módulos principales del sistema de administración del restaurante.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {modules.map((mod) => (
          <div
            key={mod.name}
            onClick={() => router.push(mod.path)}
            className="cursor-pointer p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
          >
            <div className="flex items-center mb-4 gap-3">
              {mod.icon}
              <h2 className="text-xl font-semibold text-gray-800">{mod.name}</h2>
            </div>
            <p className="text-gray-600 mb-6">{mod.description}</p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                router.push(mod.path);
              }}
              className={`text-white ${mod.color} px-4 py-2 rounded-lg hover:opacity-90 transition`}
            >
              Ir al módulo
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
