"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSessionUser, logoutUser } from "@/lib/localAuth";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

export default function AnalyticsPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const sessionUser = getSessionUser();
    if (!sessionUser) router.push("/login");
    else setUser(sessionUser);
  }, []);

  if (!user) return null;

  // 📊 Datos simulados
  const salesData = [
    { day: "Lun", ventas: 400 },
    { day: "Mar", ventas: 600 },
    { day: "Mié", ventas: 800 },
    { day: "Jue", ventas: 500 },
    { day: "Vie", ventas: 900 },
    { day: "Sáb", ventas: 1200 },
    { day: "Dom", ventas: 700 },
  ];

  const categoryData = [
    { name: "Hamburguesas", value: 45 },
    { name: "Bebidas", value: 25 },
    { name: "Postres", value: 15 },
    { name: "Extras", value: 15 },
  ];

  const COLORS = ["#4f46e5", "#22c55e", "#f59e0b", "#ef4444"];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-slate-100 py-10 px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Reportes y Analytics</h1>
            <p className="text-gray-500 text-sm">
              Bienvenido, {user.name}. Aquí tienes el resumen de tu restaurante.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => router.push("/dashboard")}
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
            >
              ⬅️ Volver
            </button>
            <button
              onClick={() => {
                logoutUser();
                router.push("/login");
              }}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
            >
              Cerrar sesión
            </button>
          </div>
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Gráfico de Ventas */}
          <div className="bg-gradient-to-br from-indigo-100 to-white rounded-2xl p-6 shadow-inner">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">Ventas Semanales</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="ventas"
                  stroke="#4f46e5"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Gráfico de Categorías */}
          <div className="bg-gradient-to-br from-green-100 to-white rounded-2xl p-6 shadow-inner">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              Distribución de Categorías
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Resumen inferior */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-indigo-600 text-white rounded-xl p-5 text-center shadow">
            <h3 className="text-lg font-semibold">Total Ventas</h3>
            <p className="text-3xl font-bold mt-2">$5,100</p>
          </div>
          <div className="bg-green-500 text-white rounded-xl p-5 text-center shadow">
            <h3 className="text-lg font-semibold">Pedidos Atendidos</h3>
            <p className="text-3xl font-bold mt-2">245</p>
          </div>
          <div className="bg-yellow-500 text-white rounded-xl p-5 text-center shadow">
            <h3 className="text-lg font-semibold">Promedio Ticket</h3>
            <p className="text-3xl font-bold mt-2">$21</p>
          </div>
        </div>
      </div>
    </div>
  );
}
