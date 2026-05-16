import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCart, removeFromCart, updateCartQuantity } from '../utils/api';
import { useCart } from '../context/CartContext';
import { FiTrash2, FiShoppingBag, FiArrowLeft, FiMinus, FiPlus, FiShield } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function Cart() {
  const { cart, setCart } = useCart();

  useEffect(() => {
    getCart().then((res) => setCart(res.data)).catch(() => {});
  }, [setCart]);

  const handleRemove = async (productId) => {
    try {
      const res = await removeFromCart({ productId });
      setCart(res.data);
      toast.success('Removed from cart');
    } catch { toast.error('Failed'); }
  };

  const handleQuantity = async (productId, quantity) => {
    if (quantity < 1) return;
    try {
      const res = await updateCartQuantity({ productId, quantity });
      setCart(res.data);
    } catch { toast.error('Failed'); }
  };

  const validCart = cart.filter((item) => item.product);
  const subtotal = validCart.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);
  const deliveryCharge = subtotal >= 499 ? 0 : 49;
  const total = subtotal + deliveryCharge;

  if (validCart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 md:py-20 text-center">
        <div className="bg-gray-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <FiShoppingBag className="text-4xl text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything to your cart yet</p>
        <Link to="/products" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 font-medium transition-all shadow-md">
          <FiShoppingBag size={18} /> Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-8">
      <div className="flex items-center gap-3 mb-6">
        <Link to="/products" className="text-gray-400 hover:text-indigo-600 transition-colors">
          <FiArrowLeft size={20} />
        </Link>
        <h2 className="text-xl md:text-2xl font-bold text-gray-900">Shopping Cart ({validCart.length})</h2>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
        <div className="lg:col-span-2 space-y-3">
          {validCart.map((item) => (
            <div key={item.product?._id} className="flex items-center gap-3 md:gap-5 bg-white p-3 md:p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <Link to={`/product/${item.product?._id}`} className="shrink-0">
                <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-50 rounded-xl overflow-hidden">
                  {item.product?.images?.[0] ? (
                    <img src={item.product.images[0]} alt={item.product.title} className="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center">
                      <FiShoppingBag size={24} className="text-gray-300" />
                    </div>
                  )}
                </div>
              </Link>

              <div className="flex-1 min-w-0">
                <Link to={`/product/${item.product?._id}`} className="font-medium text-gray-800 hover:text-indigo-600 transition-colors text-sm md:text-base line-clamp-1">
                  {item.product?.title}
                </Link>
                <p className="text-indigo-600 font-bold mt-1">₹{item.product?.price}</p>

                <div className="flex items-center justify-between mt-2 md:mt-3">
                  <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                    <button onClick={() => handleQuantity(item.product?._id, item.quantity - 1)}
                      className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600">
                      <FiMinus size={14} />
                    </button>
                    <span className="w-8 md:w-10 text-center font-semibold text-gray-800 text-sm">{item.quantity}</span>
                    <button onClick={() => handleQuantity(item.product?._id, item.quantity + 1)}
                      className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600">
                      <FiPlus size={14} />
                    </button>
                  </div>

                  <div className="flex items-center gap-3 md:gap-4">
                    <span className="font-bold text-gray-800 text-sm md:text-base">₹{item.product?.price * item.quantity}</span>
                    <button onClick={() => handleRemove(item.product?._id)}
                      className="text-gray-400 hover:text-red-500 transition-colors p-1">
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 md:p-6 sticky top-24">
            <h3 className="font-semibold text-gray-900 text-lg mb-4">Order Summary</h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium text-gray-800">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Delivery</span>
                <span className={deliveryCharge === 0 ? 'text-green-600 font-medium' : 'text-gray-800 font-medium'}>
                  {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                </span>
              </div>
              {deliveryCharge > 0 && (
                <p className="text-[11px] text-gray-400">Add ₹{499 - subtotal} more for free delivery</p>
              )}
            </div>

            <hr className="my-4" />

            <div className="flex justify-between items-baseline">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="text-xl font-bold text-indigo-600">₹{total}</span>
            </div>

            <Link to="/checkout"
              className="block text-center mt-5 bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 font-semibold text-sm transition-all shadow-md hover:shadow-lg active:scale-[0.98]">
              Proceed to Checkout
            </Link>

            <div className="mt-4 flex items-center justify-center gap-1.5 text-gray-400 text-xs">
              <FiShield size={14} />
              <span>Secure checkout with Razorpay</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
