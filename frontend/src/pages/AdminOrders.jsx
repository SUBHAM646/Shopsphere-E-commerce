import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAdminOrders, updateOrderStatus } from '../utils/api';
import { FiArrowLeft, FiPackage, FiClock, FiCheck, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const statusOptions = [
  { value: 'pending', label: 'Pending', color: 'bg-yellow-100 text-yellow-700' },
  { value: 'paid', label: 'Paid', color: 'bg-green-100 text-green-700' },
  { value: 'failed', label: 'Failed', color: 'bg-red-100 text-red-700' },
];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminOrders().then((res) => setOrders(Array.isArray(res.data) ? res.data : [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleStatus = async (id, status) => {
    try {
      await updateOrderStatus(id, { paymentStatus: status });
      setOrders((prev) => prev.map((o) => (o._id === id ? { ...o, paymentStatus: status } : o)));
      toast.success('Order updated');
    } catch { toast.error('Failed'); }
  };

  if (loading) return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="skeleton h-8 w-48 rounded mb-6" />
      <div className="skeleton h-64 rounded-xl" />
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-8">
      <Link to="/admin" className="inline-flex items-center gap-1.5 text-gray-500 hover:text-indigo-600 text-sm font-medium mb-6 transition-colors">
        <FiArrowLeft size={16} /> Back to Dashboard
      </Link>
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Manage Orders</h2>

      {orders.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <FiPackage className="text-5xl text-gray-200 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-800">No orders yet</h3>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Order ID</th>
                  <th className="p-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Customer</th>
                  <th className="p-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Total</th>
                  <th className="p-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="p-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Date</th>
                  <th className="p-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => {
                  const currentStatus = statusOptions.find((s) => s.value === order.paymentStatus) || statusOptions[0];
                  return (
                    <tr key={order._id} className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="p-4 text-sm font-mono text-gray-600">#{order.orderId?.slice(0, 10)}..</td>
                      <td className="p-4">
                        <div className="text-sm font-medium text-gray-800">{order.userId?.name || 'N/A'}</div>
                        <div className="text-xs text-gray-500">{order.userId?.email || ''}</div>
                      </td>
                      <td className="p-4 font-semibold text-gray-900">₹{order.totalPrice}</td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${currentStatus.color}`}>
                          {order.paymentStatus === 'paid' ? <FiCheck size={12} /> : order.paymentStatus === 'failed' ? <FiX size={12} /> : <FiClock size={12} />}
                          {currentStatus.label}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td className="p-4">
                        <select
                          value={order.paymentStatus}
                          onChange={(e) => handleStatus(order._id, e.target.value)}
                          className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                        >
                          {statusOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
