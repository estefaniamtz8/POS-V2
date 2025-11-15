"use client";
import { useEffect, useMemo, useRef, useState } from "react";

/**
 * /app/kitchen/page.jsx
 * Diseño KDS rediseñado en Tailwind + lógica React completa.
 *
 * Requisitos: TailwindCSS ya instalado y configurado en tu proyecto Next.js.
 */

export default function KitchenPage() {
  const [orders, setOrders] = useState([]);
  const [activeStatus, setActiveStatus] = useState("pending"); // pending | preparing | ready
  const [notification, setNotification] = useState(null);
  const nextOrderId = useRef(orders.length + 1); // para generar IDs incrementales
  const intervalRef = useRef(null);

  // Inicializar con órdenes de ejemplo
  useEffect(() => {
    const initial = [
      {
        id: "ORD-001",
        status: "pending",
        time: "12:05",
        items: [
          { name: "Hamburguesa Clásica", quantity: 2 },
          { name: "Papas Fritas", quantity: 1 },
          { name: "Refresco Grande", quantity: 2 },
        ],
        notes: "Sin cebolla",
        timerSeconds: 300,
        urgent: true,
      },
      {
        id: "ORD-002",
        status: "pending",
        time: "12:10",
        items: [
          { name: "Pizza Pepperoni", quantity: 1 },
          { name: "Ensalada César", quantity: 1 },
        ],
        notes: "",
        timerSeconds: 480,
        urgent: false,
      },
      {
        id: "ORD-003",
        status: "preparing",
        time: "11:55",
        items: [
          { name: "Hamburguesa Doble Queso", quantity: 1 },
          { name: "Aros de Cebolla", quantity: 1 },
          { name: "Malteada de Vainilla", quantity: 1 },
        ],
        notes: "Extra queso",
        timerSeconds: 180,
        urgent: false,
      },
    ];
    nextOrderId.current = initial.length + 1;
    setOrders(initial);
  }, []);

  // Estadísticas calculadas
  const stats = useMemo(() => {
    const total = orders.length;
    const pending = orders.filter((o) => o.status === "pending").length;
    const preparing = orders.filter((o) => o.status === "preparing").length;
    const ready = orders.filter((o) => o.status === "ready").length;
    const avgSeconds =
      total === 0
        ? 0
        : Math.round(
            orders.reduce((s, o) => s + (o.timerSeconds ?? 0), 0) / total
          );
    const avg = avgSeconds ? `${Math.round(avgSeconds / 60)}m` : "—";
    const completedToday = orders.filter((o) => o.status === "ready").length;
    return { total, pending, preparing, ready, avg, completedToday };
  }, [orders]);

  // Decrementar timers cada segundo para las órdenes que tengan timerSeconds
  useEffect(() => {
    const t = setInterval(() => {
      setOrders((prev) =>
        prev.map((o) =>
          o.status !== "ready" && (o.timerSeconds ?? 0) > 0
            ? { ...o, timerSeconds: Math.max(0, o.timerSeconds - 1) }
            : o
        )
      );
    }, 1000);
    return () => clearInterval(t);
  }, []);

  // Simular nuevas órdenes cada 30s
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      simulateNewOrder();
    }, 30000);
    return () => clearInterval(intervalRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orders]);

  // Util: formato mm:ss o Xm
  const formatTimer = (sec) => {
    if (sec == null) return "—";
    if (sec >= 60) return `${Math.floor(sec / 60)}m ${String(sec % 60).padStart(2, "0")}s`;
    return `${sec}s`;
  };

  // Cambiar estado de orden
  const changeOrderStatus = (orderId, targetStatus) => {
    setOrders((prev) => {
      const idx = prev.findIndex((o) => o.id === orderId);
      if (idx === -1) return prev;
      const copy = [...prev];
      copy[idx] = { ...copy[idx], status: targetStatus };
      // ajustar timer por estado
      if (targetStatus === "preparing") copy[idx].timerSeconds = copy[idx].timerSeconds ?? 600;
      if (targetStatus === "ready") copy[idx].timerSeconds = 0;
      return copy;
    });
    showNotification(
      `Orden ${orderId} movida a ${targetStatus === "preparing" ? "preparación" : "lista"}`
    );
  };

  // Simular nueva orden (para demo)
  const simulateNewOrder = () => {
    const id = `ORD-${String(nextOrderId.current).padStart(3, "0")}`;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const itemsSample = [
      [{ name: "Hamburguesa BBQ", quantity: 1 }],
      [
        { name: "Pizza Margherita", quantity: 1 },
        { name: "Refresco", quantity: 1 },
      ],
      [
        { name: "Combo Familiar", quantity: 1 },
      ],
      [
        { name: "Ensalada César", quantity: 1 },
        { name: "Agua", quantity: 1 },
      ],
    ];
    const items = itemsSample[Math.floor(Math.random() * itemsSample.length)];
    const urgent = Math.random() > 0.75;
    const newOrder = {
      id,
      status: "pending",
      time,
      items,
      notes: "",
      timerSeconds: 420 + Math.floor(Math.random() * 240), // 7-11 min
      urgent,
    };
    nextOrderId.current += 1;
    setOrders((prev) => [newOrder, ...prev]);
    showNotification(`Nueva orden recibida: ${id}`);
  };

  // Notificaciones flotantes
  const showNotification = (text) => {
    setNotification(text);
    setTimeout(() => setNotification(null), 3200);
  };

  // Contenedor de lista filtrada
  const getOrdersByStatus = (status) =>
    orders.filter((o) => o.status === status);

  // Acciones
  const startPreparing = (id) => changeOrderStatus(id, "preparing");
  const completeOrder = (id) => changeOrderStatus(id, "ready");

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        <header className="bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-lg p-6 mb-6 shadow">
          <h1 className="text-2xl md:text-3xl font-semibold flex items-center gap-3">
            <span className="text-2xl">🍽️</span> Sistema de Cocina — KDS
          </h1>
          <p className="text-slate-200 mt-1">Panel de preparación: administra pedidos en tiempo real</p>
        </header>

        {/* Tabs + stats */}
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="flex gap-3 items-center mb-4">
              {[
                { key: "pending", label: "Pendiente", color: "bg-rose-500" },
                { key: "preparing", label: "En preparación", color: "bg-amber-500" },
                { key: "ready", label: "Listo", color: "bg-emerald-500" },
              ].map((t) => (
                <button
                  key={t.key}
                  onClick={() => setActiveStatus(t.key)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold shadow-sm flex items-center gap-2 ${
                    activeStatus === t.key ? `${t.color} text-white transform -translate-y-1` : "bg-white text-slate-700"
                  }`}
                >
                  <span className={`w-3 h-3 rounded-full ${t.key === "pending" ? "bg-rose-500" : t.key === "preparing" ? "bg-amber-500" : "bg-emerald-500"}`}></span>
                  {t.label}
                  <span className="ml-2 bg-slate-100 px-2 py-0.5 rounded-full text-xs text-slate-600">
                    {getOrdersByStatus(t.key).length}
                  </span>
                </button>
              ))}
            </div>

            {/* Dashboard columns (responsive: stack on mobile) */}
            <div className="grid lg:grid-cols-3 gap-4">
              {["pending", "preparing", "ready"].map((status) => (
                <section
                  key={status}
                  className="bg-white rounded-lg shadow p-4 flex flex-col"
                  style={{ display: activeStatus === status ? "flex" : "none" }}
                >
                  <div className="flex justify-between items-center mb-3">
                    <h2 className="text-lg font-bold capitalize">
                      {status === "pending" ? "Pendiente" : status === "preparing" ? "En preparación" : "Listo"}
                    </h2>
                    <div className="flex items-center gap-3">
                      <div className="flex flex-col items-center text-sm">
                        <span className="font-semibold">{getOrdersByStatus(status).length}</span>
                        <span className="text-slate-400">Órdenes</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="flex flex-col items-center">
                          <div className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white"
                              style={{
                                background: status === "pending" ? "#ef4444" : status === "preparing" ? "#f59e0b" : "#10b981"
                              }}>
                              {/* traffic dot */}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                    {getOrdersByStatus(status).length === 0 ? (
                      <div className="text-center py-12 text-slate-400">
                        <svg className="mx-auto mb-3 w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6M9 16h6M9 8h6M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6"></path>
                        </svg>
                        <div className="font-semibold">Sin órdenes</div>
                        <div className="text-sm">Aquí aparecerán las órdenes automáticamente.</div>
                      </div>
                    ) : (
                      getOrdersByStatus(status).map((order) => (
                        <article
                          key={order.id}
                          className={`rounded-lg p-3 border-l-4 shadow-sm bg-white flex flex-col gap-3 transition-transform ${
                            order.urgent ? "animate-pulse border-l-rose-500" : "border-l-slate-200"
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <div className="text-sm text-slate-500">Pedido</div>
                              <div className="text-lg font-semibold">{order.id}</div>
                            </div>
                            <div className="text-sm text-slate-400">{order.time}</div>
                          </div>

                          <div className="space-y-1">
                            {order.items.map((it, i) => (
                              <div key={i} className="flex justify-between items-center">
                                <div className="text-sm text-slate-700">{it.name}</div>
                                <div className="text-sm font-semibold text-slate-800">x{it.quantity}</div>
                              </div>
                            ))}
                          </div>

                          {order.notes && (
                            <div className="bg-slate-50 p-2 rounded text-sm text-slate-600 italic">
                              {order.notes}
                            </div>
                          )}

                          <div className="flex justify-between items-center">
                            <div className="text-sm text-slate-600">
                              <span className="font-semibold">{order.timerSeconds != null ? formatTimer(order.timerSeconds) : "—"}</span>
                            </div>

                            <div className="flex items-center gap-2">
                              {order.status === "pending" && (
                                <button
                                  onClick={() => startPreparing(order.id)}
                                  className="px-3 py-1 text-sm bg-amber-500 hover:bg-amber-600 text-white rounded-md font-semibold"
                                >
                                  <i className="fas fa-play mr-2"></i> Iniciar
                                </button>
                              )}

                              {order.status === "preparing" && (
                                <button
                                  onClick={() => completeOrder(order.id)}
                                  className="px-3 py-1 text-sm bg-emerald-500 hover:bg-emerald-600 text-white rounded-md font-semibold"
                                >
                                  <i className="fas fa-check mr-2"></i> Completar
                                </button>
                              )}
                            </div>
                          </div>
                        </article>
                      ))
                    )}
                  </div>
                </section>
              ))}
            </div>
          </div>

          {/* Stats panel */}
          <aside className="w-full lg:w-80">
            <div className="bg-white rounded-lg shadow p-4 sticky top-6">
              <h3 className="text-lg font-bold mb-2">Estadísticas</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 rounded">
                  <div className="text-slate-400 text-sm">Total Órdenes</div>
                  <div className="text-xl font-semibold">{stats.total}</div>
                </div>
                <div className="p-3 bg-slate-50 rounded">
                  <div className="text-slate-400 text-sm">Tiempo Promedio</div>
                  <div className="text-xl font-semibold">{stats.avg}</div>
                </div>
                <div className="p-3 bg-slate-50 rounded">
                  <div className="text-slate-400 text-sm">Pendientes</div>
                  <div className="text-xl font-semibold">{stats.pending}</div>
                </div>
                <div className="p-3 bg-slate-50 rounded">
                  <div className="text-slate-400 text-sm">Completadas</div>
                  <div className="text-xl font-semibold">{stats.completedToday}</div>
                </div>
              </div>

              <div className="mt-4">
                <button
                  onClick={() => simulateNewOrder()}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md font-semibold"
                >
                  Simular nueva orden
                </button>
              </div>

              <div className="mt-4">
                <label className="block text-sm text-slate-500 mb-2">Ver estado</label>
                <select
                  value={activeStatus}
                  onChange={(e) => setActiveStatus(e.target.value)}
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="pending">Pendiente</option>
                  <option value="preparing">En preparación</option>
                  <option value="ready">Listo</option>
                </select>
              </div>
            </div>
          </aside>
        </div>

        {/* Notification */}
        {notification && (
          <div className="fixed right-6 bottom-6 bg-slate-900 text-white px-4 py-2 rounded shadow-lg z-50">
            {notification}
          </div>
        )}
      </div>
    </div>
  );
}
