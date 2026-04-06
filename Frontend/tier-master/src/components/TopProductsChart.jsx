const TopProductsChart = ({ products }) => {
  // Ordenamos los 5 productos que más dinero nos dejan (Margen * Stock)
  const topGainers = [...products]
    .sort((a, b) => ((b.sellingPrice - b.originalPrice) * b.stock) - ((a.sellingPrice - a.originalPrice) * a.stock))
    .slice(0, 5);

  return (
    <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100">
      <h3 className="text-xl font-black text-slate-800 mb-6 uppercase tracking-tighter">Top 5 Rentabilidad Total</h3>
      <div className="space-y-6">
        {topGainers.map((p, i) => (
          <div key={i} className="space-y-2">
            <div className="flex justify-between text-sm font-bold">
              <span className="text-slate-600">{p.name}</span>
              <span className="text-emerald-600">+${((p.sellingPrice - p.originalPrice) * p.stock).toFixed(2)}</span>
            </div>
            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
              <div 
                className="bg-emerald-500 h-full rounded-full transition-all duration-1000" 
                style={{ width: `${(p.stock / 100) * 100}%` }} // Ejemplo de barra dinámica
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default TopProductsChart;