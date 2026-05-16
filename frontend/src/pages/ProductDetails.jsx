import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProduct, addToCart, addToWishlist, removeFromWishlist } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FiStar, FiShoppingCart, FiHeart, FiShield, FiTruck, FiRefreshCw, FiMinus, FiPlus, FiArrowLeft } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { user } = useAuth();
  const { setCart, setWishlist, wishlist } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    getProduct(id).then((res) => setProduct(res.data)).catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setQuantity(1);
    setSelectedImage(0);
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) return navigate('/login');
    try {
      const res = await addToCart({ productId: id, quantity });
      setCart(res.data);
      toast.success('Added to cart!');
    } catch { toast.error('Failed to add'); }
  };

  const handleWishlist = async () => {
    if (!user) return navigate('/login');
    try {
      const inWishlist = wishlist.some((item) => (item._id || item) === id);
      const res = inWishlist ? await removeFromWishlist({ productId: id }) : await addToWishlist({ productId: id });
      setWishlist(res.data);
      toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist!');
    } catch { toast.error('Failed'); }
  };

  const allImages = product?.images?.length > 0 ? product.images : [];

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="skeleton aspect-square rounded-2xl" />
        <div className="space-y-4">
          <div className="skeleton h-5 w-20 rounded" />
          <div className="skeleton h-8 w-3/4 rounded" />
          <div className="skeleton h-5 w-32 rounded" />
          <div className="skeleton h-10 w-40 rounded" />
          <div className="skeleton h-20 w-full rounded" />
        </div>
      </div>
    </div>
  );

  if (!product) return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Product not found</h2>
      <Link to="/products" className="text-indigo-600 hover:underline">Browse products</Link>
    </div>
  );

  const inWishlist = wishlist.some((item) => (item._id || item) === id);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
      <Link to="/products" className="inline-flex items-center gap-1.5 text-gray-500 hover:text-indigo-600 text-sm font-medium mb-6 transition-colors">
        <FiArrowLeft size={16} /> Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-6 md:gap-10">
        <div className="space-y-3">
          <div className="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden aspect-square relative">
            {allImages[selectedImage] ? (
              <img src={allImages[selectedImage]} alt={product.title} className="h-full w-full object-cover image-zoom" />
            ) : (
              <div className="h-full w-full flex items-center justify-center">
                <FiShoppingCart size={80} className="text-gray-200" />
              </div>
            )}
            {(product.rating || 0) >= 4.5 && (
              <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">BESTSELLER</span>
            )}
          </div>
          {allImages.length > 1 && (
            <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
              {allImages.map((img, i) => (
                <button key={i} onClick={() => setSelectedImage(i)}
                  className={`shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-xl border-2 overflow-hidden transition-all ${selectedImage === i ? 'border-indigo-600 shadow-md' : 'border-gray-200 hover:border-gray-300'}`}>
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex items-start gap-3 mb-3">
            <div>
              <span className="inline-block text-xs font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">{product.category}</span>
            </div>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-3">{product.title}</h1>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-1.5 bg-green-50 text-green-700 px-2.5 py-1 rounded-lg">
              <FiStar size={14} fill="currentColor" />
              <span className="font-semibold text-sm">{product.rating || 'N/A'}</span>
            </div>
            <span className="text-gray-300">|</span>
            <span className="text-sm text-gray-500">Stock: <span className={`font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>{product.stock > 0 ? `${product.stock} units` : 'Out of stock'}</span></span>
          </div>

          <div className="bg-gray-50 rounded-2xl p-5 md:p-6 mb-6">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl md:text-4xl font-extrabold text-indigo-600">₹{product.price}</span>
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium text-gray-700">Quantity:</span>
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600">
                <FiMinus size={16} />
              </button>
              <span className="w-12 text-center font-semibold text-gray-800 text-sm">{quantity}</span>
              <button onClick={() => setQuantity((q) => Math.min(product.stock || 99, q + 1))}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600">
                <FiPlus size={16} />
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3.5 rounded-xl hover:bg-indigo-700 font-semibold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] shadow-md hover:shadow-lg">
              <FiShoppingCart size={18} /> {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
            <button onClick={handleWishlist}
              className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm border transition-all active:scale-[0.98] ${inWishlist ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100' : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200'}`}>
              <FiHeart size={18} fill={inWishlist ? 'currentColor' : 'none'} /> {inWishlist ? 'Saved' : 'Save to Wishlist'}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 border-t border-gray-100 pt-6">
            <div className="text-center p-3 bg-gray-50 rounded-xl">
              <FiTruck size={20} className="mx-auto mb-1.5 text-indigo-600" />
              <p className="text-xs font-medium text-gray-700">Free Delivery</p>
              <p className="text-[10px] text-gray-500">On orders above ₹499</p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-xl">
              <FiRefreshCw size={20} className="mx-auto mb-1.5 text-indigo-600" />
              <p className="text-xs font-medium text-gray-700">Easy Returns</p>
              <p className="text-[10px] text-gray-500">7-day return policy</p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-xl">
              <FiShield size={20} className="mx-auto mb-1.5 text-indigo-600" />
              <p className="text-xs font-medium text-gray-700">Secure</p>
              <p className="text-[10px] text-gray-500">100% secure checkout</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
