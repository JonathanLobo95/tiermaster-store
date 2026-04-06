const AdminDashboard = ({ products }) => {
  // Estos cálculos usarán los datos exactos de tu base de datos
  const totalValue = products.reduce((acc, p) => acc + (p.originalPrice * p.stock), 0);
  const totalProfit = products.reduce((acc, p) => acc + ((p.sellingPrice - p.originalPrice) * p.stock), 0);
  const lowStock = products.filter(p => p.stock < 5).length;

  return (
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">      <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Valor Inventario</p>
        <p className="text-3xl font-black text-slate-900">${totalValue.toFixed(2)}</p>
      </div>
      <div className="bg-emerald-50 p-6 rounded-[32px] border border-emerald-100">
        <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Ganancia Proyectada</p>
        <p className="text-3xl font-black text-emerald-700">${totalProfit.toFixed(2)}</p>
      </div>
      <div className={`p-6 rounded-[32px] border ${lowStock > 0 ? 'bg-rose-50 border-rose-100' : 'bg-slate-50 border-slate-100'}`}>
        <p className={`text-[10px] font-black uppercase tracking-widest ${lowStock > 0 ? 'text-rose-600' : 'text-slate-400'}`}>Alertas de Stock</p>
        <p className={`text-3xl font-black ${lowStock > 0 ? 'text-rose-700' : 'text-slate-900'}`}>{lowStock}</p>
      </div>
    </div>
  );
};
export default AdminDashboard;