import React, { useState, useEffect } from 'react';
import { LayoutDashboard, ShoppingBag, BarChart3, Users, LogOut } from 'lucide-react';
import { useAuth } from '../AuthContext';
import ProductList from './ProductList';
import AdminDashboard from './AdminDashboard';
import TopProductsChart from './TopProductsChart';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState([]);
  const { logout, user } = useAuth();

  useEffect(() => {
    fetch('http://localhost:8080/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("Error cargando productos:", err));
  }, []);

  const menuItems = [
    { id: 'dashboard', label: 'Resumen', icon: <LayoutDashboard size={20} /> },
    { id: 'inventory', label: 'Inventario', icon: <ShoppingBag size={20} /> },
    { id: 'analytics', label: 'Analíticas', icon: <BarChart3 size={20} /> },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 flex-col lg:flex-row">
      {/* SIDEBAR ADAPTABLE: 
          - En móvil: Horizontal abajo, fijo.
          - En PC: Vertical izquierda, fijo. */}
      <aside className="w-full lg:w-64 bg-slate-900 text-white p-4 lg:p-6 fixed bottom-0 lg:top-0 h-20 lg:h-full flex lg:flex-col z-50 border-t lg:border-none border-slate-800">
        <div className="hidden lg:block mb-10 px-2">
          <h1 className="text-xl font-black tracking-tighter text-blue-400">TIER MASTER <span className="text-white">PRO</span></h1>
        </div>

        <nav className="flex lg:flex-col flex-1 justify-around lg:justify-start gap-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                activeTab === item.id ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800'
              }`}
            >
              {item.icon} <span className="hidden sm:inline lg:inline">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="hidden lg:block pt-6 border-t border-slate-800">
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 text-rose-400 font-bold hover:bg-rose-500/10 rounded-xl">
            <LogOut size={20} /> Salir
          </button>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL ADAPTABLE:
          - En móvil: Sin margen izquierdo, margen abajo para el menú.
          - En PC: Margen izquierdo de 64 para no chocar con el sidebar. */}
      <main className="flex-1 lg:ml-64 p-4 lg:p-8 mb-20 lg:mb-0">
        <header className="mb-6 lg:mb-10">
          <h2 className="text-2xl lg:text-4xl font-black text-slate-800 tracking-tighter uppercase">
            {activeTab === 'inventory' ? 'Gestión de Stock' : activeTab}
          </h2>
          <p className="text-sm lg:text-base text-slate-500">Hola, {user?.username}</p>
        </header>

        <div className="animate-in fade-in duration-500">
          {activeTab === 'dashboard' && (
            <div className="space-y-6 lg:space-y-8">
              <AdminDashboard products={products} />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                <TopProductsChart products={products} />
                <div className="bg-slate-900 rounded-[30px] lg:rounded-[40px] p-6 lg:p-8 text-white flex flex-col justify-center">
                  <h3 className="text-blue-400 font-black mb-2 uppercase text-[10px] tracking-widest">Tip de Inteligencia</h3>
                  <p className="text-slate-300 text-base lg:text-lg leading-tight">
                    Producto estrella: <span className="text-white font-bold">
                      {products.length > 0 ? [...products].sort((a,b) => (b.sellingPrice-b.originalPrice) - (a.sellingPrice-a.originalPrice))[0].name : "..."}
                    </span>.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'inventory' && (
            /* Envoltorio con overflow para que la tabla no rompa el móvil */
            <div className="overflow-x-auto">
              <ProductList products={products} setProducts={setProducts} />
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="max-w-4xl mx-auto">
              <TopProductsChart products={products} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;