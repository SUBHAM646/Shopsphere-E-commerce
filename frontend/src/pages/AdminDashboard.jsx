import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAdminDashboard } from '../utils/api';
import { FiUsers, FiPackage, FiShoppingBag, FiDollarSign, FiPlus, FiSettings } from 'react-icons/fi';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminDashboard().then((res) => setData(res.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="skeleton h-8 w-48 rounded mb-6" />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((n) => <div key={n} className="skeleton h-28 rounded-xl" />)}
      </div>
    </div>
  );

  const stats = [
    { label: 'Total Users', value: data?.totalUsers || 0, icon: FiUsers, color: 'from-blue-500 to-blue-600', bg: 'bg-blue-50' },
    { label: 'Total Products', value: data?.totalProducts || 0, icon: FiShoppingBag, color: 'from-purple-500 to-purple-600', bg: 'bg-purple-50' },
    { label: 'Total Orders', value: data?.totalOrders || 0, icon: FiPackage, color: 'from-green-500 to-green-600', bg: 'bg-green-50' },
    { label: 'Total Revenue', value: `₹${data?.totalRevenue || 0}`, icon: FiDollarSign, color: 'from-indigo-500 to-indigo-600', bg: 'bg-indigo-50' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">Admin Dashboard</h2>
          <p className="text-sm text-gray-500 mt-0.5">Manage your store</p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/add-product" className="flex items-center gap-1.5 bg-indigo-600 text-white px-4 py-2.5 rounded-xl hover:bg-indigo-700 text-sm font-medium transition-all shadow-md active:scale-95">
            <FiPlus size={16} /> Add Product
          </Link>
          <Link to="/admin/orders" className="flex items-center gap-1.5 bg-gray-600 text-white px-4 py-2.5 rounded-xl hover:bg-gray-700 text-sm font-medium transition-all shadow-md active:scale-95">
            <FiSettings size={16} /> Manage Orders
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className={`${stat.bg} rounded-2xl p-5 md:p-6 border border-white/60 hover:shadow-lg transition-all`}>
            <div className="flex items-center gap-4">
              <div className={`bg-gradient-to-br ${stat.color} p-3 rounded-xl text-white shadow-md`}>
                <stat.icon size={22} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                <p className="text-xl md:text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {data?.categoryStats && data.categoryStats.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 md:p-6">
          <h3 className="font-semibold text-gray-900 text-lg mb-4">Category Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Category</th>
                  <th className="py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Products</th>
                  <th className="py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Avg Price</th>
                </tr>
              </thead>
              <tbody>
                {data.categoryStats.map((cat) => (
                  <tr key={cat._id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 text-sm font-medium text-gray-800">{cat._id}</td>
                    <td className="py-3 text-sm text-gray-600">{cat.count}</td>
                    <td className="py-3 text-sm font-medium text-gray-800">₹{Math.round(cat.avgPrice)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
