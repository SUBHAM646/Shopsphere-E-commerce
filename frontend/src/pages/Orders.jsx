import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getOrders } from '../utils/api';
import { FiPackage, FiShoppingBag, FiCheck, FiClock, FiX } from 'react-icons/fi';

const statusConfig = {
  paid: { icon: FiCheck, color: 'bg-green-100 text-green-700', label: 'Paid' },
  failed: { icon: FiX, color: 'bg-red-100 text-red-700', label: 'Failed' },
  pending: { icon: FiClock, color: 'bg-yellow-100 text-yellow-700', label: 'Pending' },
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrders().then((res) => setOrders(Array.isArray(res.data) ? res.data : [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="skeleton h-8 w-40 rounded mb-6" />
      <div className="space-y-4">
        {[1, 2, 3].map((n) => (
          <div key={n} className="bg-white rounded-xl border border-gray-100 p-6">
            <div className="skeleton h-5 w-48 rounded mb-3" />
            <div className="skeleton h-4 w-32 rounded mb-2" />
            <div className="skeleton h-4 w-full rounded" />
          </div>
        ))}
      </div>
    </div>
  );

  if (orders.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="bg-gray-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <FiPackage className="text-4xl text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">No orders yet</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't placed any orders yet</p>
        <Link to="/products" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 font-medium transition-all shadow-md">
          <FiShoppingBag size={18} /> Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 md:py-8">
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">My Orders ({orders.length})</h2>
      <div className="space-y-4">
        {orders.map((order) => {
          const status = statusConfig[order.paymentStatus] || statusConfig.pending;
          const StatusIcon = status.icon;
          return (
            <div key={order._id} className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-5 md:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
                    <FiPackage size={20} className="text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-mono">#{order.orderId?.slice(0, 12)}...</p>
                    <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${status.color}`}>
                  <StatusIcon size={14} /> {status.label}
                </span>
              </div>
              <div className="space-y-2">
                {order.products?.map((item, i) => (
                  <div key={i} className="flex justify-between text-sm py-1">
                    <span className="text-gray-600">{item.product?.title || 'Product'} <span className="text-gray-400">x{item.quantity}</span></span>
                    <span className="font-medium text-gray-800">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <hr className="my-3" />
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{order.products?.length || 0} item(s)</span>
                <span className="text-lg font-bold text-indigo-600">₹{order.totalPrice}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
