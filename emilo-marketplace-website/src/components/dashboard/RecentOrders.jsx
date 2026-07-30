import { recentOrders } from '../../data/orders';
import { MoreHorizontal, Download, Eye, Mail } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const getStatusBadge = (status) => {
  switch (status) {
    case 'Delivered': return 'bg-green-100 text-green-700';
    case 'Processing': return 'bg-brand-light text-brand-primary';
    case 'Pending': return 'bg-orange-100 text-orange-700';
    case 'Shipped': return 'bg-blue-100 text-blue-700';
    case 'Cancelled': return 'bg-red-100 text-red-700';
    default: return 'bg-gray-100 text-gray-700';
  }
};

export const RecentOrders = () => {
  const [openDropdownId, setOpenDropdownId] = useState(null);

  const toggleDropdown = (id) => {
    if (openDropdownId === id) setOpenDropdownId(null);
    else setOpenDropdownId(id);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden h-full flex flex-col">
      <div className="p-6 border-b border-gray-100 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
        <button className="text-sm font-medium text-brand-primary hover:text-brand-primaryHover">View All</button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <th className="p-4 pl-6">Order ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Gift Product</th>
              <th className="p-4">Delivery Date</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
              <th className="p-4 pr-6 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 text-sm text-gray-700">
            {recentOrders.map((order, idx) => (
              <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 pl-6 font-medium text-gray-900">{order.id}</td>
                <td className="p-4 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-brand-light text-brand-primary flex items-center justify-center text-xs font-bold">
                    {order.customer.charAt(0)}
                  </div>
                  {order.customer}
                </td>
                <td className="p-4">{order.product}</td>
                <td className="p-4 text-gray-500">{order.date}</td>
                <td className="p-4 font-medium">{order.amount}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusBadge(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="p-4 pr-6 text-right relative">
                  <button 
                    onClick={() => toggleDropdown(order.id)}
                    className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                  
                  <AnimatePresence>
                    {openDropdownId === order.id && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.1 }}
                        className="absolute right-6 top-10 w-48 bg-white rounded-xl shadow-lg border border-gray-100 z-10 py-1"
                      >
                        <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                          <Eye className="w-4 h-4 text-gray-400" /> View Order
                        </button>
                        <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                          <Mail className="w-4 h-4 text-gray-400" /> Contact Customer
                        </button>
                        <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                          <Download className="w-4 h-4 text-gray-400" /> Download Invoice
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
