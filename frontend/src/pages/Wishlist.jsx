import { useEffect } from "react";
import { Link } from "react-router-dom";
import { getWishlist, addToCart, removeFromWishlist } from "../utils/api";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { FiHeart, FiShoppingCart, FiTrash2, FiArrowLeft } from "react-icons/fi";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Wishlist() {
  const { wishlist, setWishlist, setCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    getWishlist()
      .then((res) => setWishlist(res.data))
      .catch(() => {});
  }, [setWishlist]);

  // const handleAddToCart = async (productId) => {
  //   if (!user) return navigate("/login");
  //   try {
  //     const res = await addToCart({ productId });
  //     setCart(res.data);
  //     toast.success("Added to cart!");
  //   } catch {
  //     toast.error("Failed");
  //   }
  // };

  const handleAddToCart = async (productId) => {
    console.log("PRODUCT ID:", productId);

    if (!productId) {
      toast.error("Invalid Product ID");
      return;
    }

    if (!user) return navigate("/login");

    try {
      const res = await addToCart({
        productId,
        quantity: 1,
      });

      setCart(res.data);

      toast.success("Added to cart!");
    } catch (err) {
      console.log(err.response?.data);

      toast.error("Failed");
    }
  };

  const handleRemove = async (productId) => {
    try {
      const res = await removeFromWishlist({ productId });
      setWishlist(res.data);
      toast.success("Removed from wishlist");
    } catch {
      toast.error("Failed");
    }
  };

  if (wishlist.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="bg-gray-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <FiHeart className="text-4xl text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Your wishlist is empty
        </h2>
        <p className="text-gray-500 mb-6">
          Save your favorite items here and shop them later!
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 font-medium transition-all shadow-md"
        >
          <FiShoppingCart size={18} /> Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-8">
      <div className="flex items-center gap-3 mb-6">
        <Link
          to="/products"
          className="text-gray-400 hover:text-indigo-600 transition-colors"
        >
          <FiArrowLeft size={20} />
        </Link>
        <h2 className="text-xl md:text-2xl font-bold text-gray-900">
          My Wishlist ({wishlist.length})
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
        {wishlist.map((item) => {
          const product = item.product || item;
          return (
            <div
              key={product._id}
              className="product-card bg-white rounded-xl border border-gray-100 overflow-hidden group shadow-sm hover:shadow-xl"
            >
              <Link to={`/product/${product._id}`}>
                <div className="aspect-square bg-gray-50 flex items-center justify-center overflow-hidden">
                  {product.images?.[0] ? (
                    <img
                      src={`http://localhost:5000/${product.images[0]}`}
                      alt={product.title}
                      className="image-zoom h-full w-full object-cover"
                    />
                  ) : (
                    <FiShoppingCart size={36} className="text-gray-300" />
                  )}
                </div>
              </Link>
              <div className="p-3 md:p-4">
                <h3 className="font-medium text-gray-800 text-sm md:text-base line-clamp-1">
                  {product.title}
                </h3>
                <p className="text-base md:text-lg font-bold text-indigo-600 mt-1">
                  ₹{product.price}
                </p>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => handleAddToCart(product._id)}
                    className="flex-1 flex items-center justify-center gap-1.5 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 text-xs md:text-sm font-medium transition-all active:scale-95"
                  >
                    <FiShoppingCart size={14} /> Add to Cart
                  </button>
                  <button
                    onClick={() => handleRemove(product._id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
