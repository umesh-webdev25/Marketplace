import { topProducts } from '../../data/dashboardData';

export const TopProducts = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden h-full flex flex-col">
      <div className="p-6 border-b border-gray-100 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">Top Gift Products</h2>
        <button className="text-sm font-medium text-brand-primary hover:text-brand-primaryHover">View All</button>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-5">
          {topProducts.map((product) => (
            <div key={product.id} className="flex items-center gap-4">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-12 h-12 rounded-lg object-cover bg-gray-100 border border-gray-200"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-gray-900 truncate">{product.name}</h3>
                <p className="text-xs text-gray-500">{product.category}</p>
                <div className="mt-2 w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-brand-primary h-1.5 rounded-full" 
                    style={{ width: `${product.progress}%` }}
                  />
                </div>
              </div>
              <div className="text-right ml-2 flex-shrink-0">
                <p className="text-sm font-bold text-gray-900">{product.revenue}</p>
                <p className="text-xs text-gray-500">{product.orders} orders</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
