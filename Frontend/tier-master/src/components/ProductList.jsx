import React, { useState } from 'react';
import { Package, Plus, Search, Edit, Trash2, X, History, Upload, Loader2 } from 'lucide-react';

const ProductList = ({ products, setProducts }) => {
  const [searchItem, setSearchItem] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  const initialFormState = {
    name: '', originalPrice: '', sellingPrice: '', sku: '', imageUrl: '', stock: 0, description: ''
  };

  const [productForm, setProductForm] = useState(initialFormState);

  const addLog = (message) => {
    const time = new Date().toLocaleTimeString();
    setLogs(prev => [`[${time}] ${message}`, ...prev].slice(0, 5));
  };


  // 1. INSERTAR O ACTUALIZAR
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const url = editingId 
      ? `http://localhost:8080/api/products/${editingId}` 
      : 'http://localhost:8080/api/products';
    
    const method = editingId ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productForm),
      });

      if (response.ok) {
        const savedProduct = await response.json();
        
        if (editingId) {
          setProducts(products.map(p => p.id === editingId ? savedProduct : p));
          addLog(`Actualizado: ${savedProduct.name}`);
        } else {
          setProducts([...products, savedProduct]);
          addLog(`Creado: ${savedProduct.name}`);
        }
        
        closeModal();
      }
    } catch (error) {
      addLog("Error de conexión con el servidor");
    } finally {
      setLoading(false);
    }
  };

  // 2. ELIMINAR
  const handleDelete = async (id, name) => {
    if (!window.confirm(`¿Estás seguro de eliminar ${name}?`)) return;

    try {
      const response = await fetch(`http://localhost:8080/api/products/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setProducts(products.filter(p => p.id !== id));
        addLog(`Eliminado: ${name}`);
      }
    } catch (error) {
      addLog("No se pudo eliminar el producto");
    }
  };

  // 3. PREPARAR EDICIÓN
  const handleEditClick = (product) => {
    setEditingId(product.id);
    setProductForm({
      name: product.name,
      originalPrice: product.originalPrice,
      sellingPrice: product.sellingPrice,
      sku: product.sku,
      imageUrl: product.imageUrl || '',
      stock: product.stock,
      description: product.description || ''
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setProductForm(initialFormState);
  };

  // --- FILTRADO Y EXPORTACIÓN ---
  const filteredProducts = products.filter(p =>
    (p.name?.toLowerCase() || "").includes(searchItem.toLowerCase()) ||
    (p.sku?.toLowerCase() || "").includes(searchItem.toLowerCase())
  );

  const exportToCSV = () => {
    const headers = ["ID", "Nombre", "SKU", "Costo", "Precio Venta", "Stock"];
    const rows = products.map(p => [p.id, p.name, p.sku, p.originalPrice, p.sellingPrice, p.stock]);
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "inventario.csv";
    link.click();
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between gap-4 items-center bg-white p-6 rounded-[32px] shadow-sm border border-slate-100">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" placeholder="Buscar producto o SKU..." 
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            value={searchItem} onChange={(e) => setSearchItem(e.target.value)}
          />
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <button onClick={exportToCSV} className="bg-emerald-50 text-emerald-600 px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-emerald-100">
            <Upload size={20} className="rotate-180" /> Exportar
          </button>
          <button onClick={() => { setEditingId(null); setProductForm(initialFormState); setIsModalOpen(true); }} 
            className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-700 shadow-lg shadow-blue-200">
            <Plus size={20} /> Nuevo
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="bg-slate-50/50 text-slate-400 text-[11px] uppercase font-black tracking-widest border-b border-slate-100">
                    <th className="p-6">Producto</th>
                    <th className="p-6">Finanzas</th>
                    <th className="p-6">Margen</th>
                    <th className="p-6 text-center">Stock</th>
                    <th className="p-6 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredProducts.map(product => {
                    const profit = (product.sellingPrice || 0) - (product.originalPrice || 0);
                    return (
                      <tr key={product.id} className="hover:bg-slate-50/80 transition-colors group">
                        <td className="p-6">
                          <div className="flex items-center gap-4">
                          <img 
                              src={product.imageUrl || product.image || product.url || 'https://via.placeholder.com/150'} 
                              className="w-12 h-12 object-contain rounded-lg bg-slate-100 p-1" 
                              alt={product.name}
                            />
                            <div>
                              <div className="font-bold text-slate-800">{product.name}</div>
                              <span className="text-[10px] font-mono text-slate-400 uppercase">{product.sku}</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-6">
                          <div className="text-lg font-black text-slate-900">${product.sellingPrice}</div>
                          <div className="text-[10px] text-slate-400 italic">Costo: ${product.originalPrice}</div>
                        </td>
                        <td className="p-6">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${profit > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                            +${profit.toFixed(2)}
                          </span>
                        </td>
                        <td className="p-6 text-center font-black">{product.stock}</td>
                        <td className="p-6 text-center">
                          <div className="flex justify-center gap-2">
                            <button onClick={() => handleEditClick(product)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit size={18} /></button>
                            <button onClick={() => handleDelete(product.id, product.name)} className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg"><Trash2 size={18} /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* LOGS */}
        <div className="hidden lg:block">
          <div className="bg-slate-900 rounded-[32px] p-6 text-white shadow-xl h-fit">
            <h3 className="text-[10px] font-black mb-4 text-slate-400 tracking-widest uppercase flex items-center gap-2">
              <History size={14} className="text-blue-400"/> Actividad
            </h3>
            <div className="space-y-3">
              {logs.map((log, i) => (
                <div key={i} className="text-[10px] border-l-2 border-blue-500 pl-3 py-1 bg-white/5 rounded-r-lg">{log}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MODAL FORMULARIO */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-xl rounded-[40px] p-10 shadow-2xl relative animate-in zoom-in duration-300">
            <button onClick={closeModal} className="absolute top-8 right-8 text-slate-400 hover:text-slate-600"><X size={24}/></button>
            <h2 className="text-2xl font-black mb-8">{editingId ? 'Editar Producto' : 'Nuevo Producto'}</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Nombre</label>
                  <input required className="w-full bg-slate-50 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500" 
                    value={productForm.name} onChange={e => setProductForm({...productForm, name: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-2">SKU</label>
                  <input required className="w-full bg-slate-50 p-4 rounded-2xl outline-none" 
                    value={productForm.sku} onChange={e => setProductForm({...productForm, sku: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Stock</label>
                  <input type="number" required className="w-full bg-slate-50 p-4 rounded-2xl outline-none" 
                    value={productForm.stock} onChange={e => setProductForm({...productForm, stock: parseInt(e.target.value)})} />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Costo ($)</label>
                  <input type="number" step="0.01" required className="w-full bg-slate-50 p-4 rounded-2xl outline-none" 
                    value={productForm.originalPrice} onChange={e => setProductForm({...productForm, originalPrice: parseFloat(e.target.value)})} />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Venta ($)</label>
                  <input type="number" step="0.01" required className="w-full bg-slate-50 p-4 rounded-2xl outline-none" 
                    value={productForm.sellingPrice} onChange={e => setProductForm({...productForm, sellingPrice: parseFloat(e.target.value)})} />
                </div>
                <div className="col-span-2">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-2">URL Imagen</label>
                  <input className="w-full bg-slate-50 p-4 rounded-2xl outline-none" 
                    value={productForm.imageUrl} onChange={e => setProductForm({...productForm, imageUrl: e.target.value})} />
                </div>
              </div>
              
              <button disabled={loading} type="submit" className="w-full bg-blue-600 text-white py-5 rounded-3xl font-black text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all flex justify-center items-center gap-2">
                {loading && <Loader2 className="animate-spin" />}
                {editingId ? 'GUARDAR CAMBIOS' : 'CREAR PRODUCTO'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;