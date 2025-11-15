"use client";
import { useState, useEffect, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import "./ticket.css";


export default function CajaPage() {
  const [products, setProducts] = useState([]);
  const [currentOrder, setCurrentOrder] = useState([]);
  const [currentCategory, setCurrentCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [notification, setNotification] = useState("");
  const [showTicket, setShowTicket] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [ticketDate, setTicketDate] = useState("");

  const ticketRef = useRef();

  // Inicializar productos
  useEffect(() => {
    setProducts([
      { id: 1, name: "Hamburguesa Clásica", description: "Hamburguesa con carne, lechuga y tomate", price: 50.0, category: "hamburguesas" },
      { id: 2, name: "Hamburguesa Doble Queso", description: "Doble carne y doble queso", price: 75.0, category: "hamburguesas" },
      { id: 3, name: "Pizza Pepperoni", description: "Extra pepperoni y queso mozzarella", price: 140.0, category: "pizzas" },
      { id: 4, name: "Pizza Hawaiana", description: "Jamón, piña y queso mozzarella", price: 130.0, category: "pizzas" },
      { id: 5, name: "Refresco Grande", description: "Refresco de 500ml", price: 25.0, category: "bebidas" },
      { id: 6, name: "Helado de Vainilla", description: "Helado artesanal de vainilla", price: 40.0, category: "postres" },
      { id: 7, name: "Combo Familiar", description: "2 hamburguesas, papas y 2 refrescos", price: 180.0, category: "combos" },
    ]);
  }, []);

  // Filtrar productos
  const filteredProducts = products.filter((p) => {
    const matchesCategory = currentCategory === "all" || p.category === currentCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Agregar producto al pedido
  const addToOrder = (product) => {
    setCurrentOrder((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setNotification(`${product.name} agregado al pedido`);
    setTimeout(() => setNotification(""), 2500);
  };

  // Actualizar cantidad
  const updateQuantity = (id, change) => {
    setCurrentOrder((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + change } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  // Vaciar pedido
  const clearOrder = () => {
    setCurrentOrder([]);
    setNotification("Pedido vaciado");
    setTimeout(() => setNotification(""), 2500);
  };

  const total = currentOrder.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Mostrar ticket
  const handlePayment = (method) => {
    if (currentOrder.length === 0) {
      setNotification("Agregue productos al pedido primero");
      setTimeout(() => setNotification(""), 2500);
      return;
    }
    setPaymentMethod(method);
    setTicketDate(new Date().toLocaleString());
    setShowTicket(true);
  };

  // Cerrar ticket
  const closeTicket = () => {
    setShowTicket(false);
    setCurrentOrder([]);
  };

  // 🖨️ Imprimir ticket
  const handlePrint = useReactToPrint({
    content: () => ticketRef.current,
    documentTitle: "Ticket FastFood Mall",
    onAfterPrint: () => alert("✅ Ticket impreso correctamente"),
  });

  return (
    <div className="p-6">
      <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white text-center py-6 rounded-2xl mb-6 shadow">
        <h1 className="text-3xl font-bold">🍔 Sistema POS - FastFood Mall</h1>
      </header>

      {/* Barra de búsqueda */}
      <div className="flex justify-center mb-6 max-w-xl mx-auto">
        <input
          type="text"
          placeholder="Buscar productos..."
          className="flex-1 p-3 rounded-l-lg border shadow"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 rounded-r-lg font-bold">
          Buscar
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Productos */}
        <div className="md:col-span-2">
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {["all", "hamburguesas", "pizzas", "bebidas", "postres", "combos"].map((cat) => (
              <button
                key={cat}
                onClick={() => setCurrentCategory(cat)}
                className={`px-4 py-2 rounded-full font-semibold shadow ${
                  currentCategory === cat
                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white"
                    : "bg-white"
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow p-4 hover:-translate-y-1 transition"
              >
                <div className="h-32 bg-gradient-to-r from-purple-400 to-blue-400 flex items-center justify-center text-white font-bold rounded-lg mb-3">
                  {product.name}
                </div>
                <h3 className="font-bold text-lg">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-2">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-purple-700">${product.price.toFixed(2)}</span>
                  <button
                    className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 py-2 rounded-lg text-sm font-semibold"
                    onClick={() => addToOrder(product)}
                  >
                    Agregar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Panel del pedido */}
        <div className="bg-white p-4 rounded-xl shadow sticky top-6 h-fit">
          <h2 className="text-xl font-bold text-purple-600 mb-3">🛒 Pedido Actual</h2>
          {currentOrder.length === 0 ? (
            <p className="text-gray-400 italic text-center py-8">
              No hay productos en el pedido
            </p>
          ) : (
            <>
              {currentOrder.map((item) => (
                <div key={item.id} className="flex justify-between items-center border-b py-2">
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="bg-gray-200 rounded-full w-6 h-6 flex items-center justify-center font-bold"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="bg-gray-200 rounded-full w-6 h-6 flex items-center justify-center font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
              <div className="text-right font-bold text-lg mt-4 text-purple-700">
                Total: ${total.toFixed(2)}
              </div>

              <div className="flex flex-col gap-2 mt-4">
                <button
                  onClick={() => handlePayment("Efectivo")}
                  className="bg-green-500 text-white py-2 rounded-lg font-bold hover:bg-green-600"
                >
                  💵 Pagar en Efectivo
                </button>
                <button
                  onClick={() => handlePayment("Tarjeta")}
                  className="bg-blue-500 text-white py-2 rounded-lg font-bold hover:bg-blue-600"
                >
                  💳 Pagar con Tarjeta
                </button>
                <button
                  onClick={clearOrder}
                  className="bg-red-500 text-white py-2 rounded-lg font-bold hover:bg-red-600"
                >
                  🗑️ Vaciar Pedido
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Modal del ticket */}
      {showTicket && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-xl max-w-md w-full">
            {/* Contenido del ticket imprimible */}
            <div ref={ticketRef} className="text-sm">
              <div className="border-b border-gray-300 pb-3 mb-3 text-center">
                <h2 className="text-2xl font-bold text-purple-700">FastFood Mall</h2>
                <p className="text-gray-600">Ticket de compra</p>
                <p className="text-gray-400 text-sm">{ticketDate}</p>
              </div>

              <div className="space-y-2">
                {currentOrder.map((item) => (
                  <div key={item.id} className="flex justify-between text-gray-700">
                    <span>
                      {item.quantity}x {item.name}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-300 mt-4 pt-3 text-right text-lg font-bold text-purple-700">
                Total: ${total.toFixed(2)}
              </div>
              <p className="text-center text-sm text-blue-600 italic mt-1">
                Método de pago: {paymentMethod}
              </p>
            </div>

            <div className="flex flex-col gap-2 mt-6">
              <button
                onClick={handlePrint}
                className="bg-green-600 text-white py-2 rounded-lg font-bold hover:bg-green-700"
              >
                🖨️ Imprimir Ticket
              </button>
              <button
                onClick={closeTicket}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 rounded-lg font-bold hover:opacity-90"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notificación */}
      {notification && (
        <div className="fixed top-6 right-6 bg-green-500 text-white py-2 px-4 rounded shadow-lg transition">
          ✅ {notification}
        </div>
      )}
    </div>
  );
}
