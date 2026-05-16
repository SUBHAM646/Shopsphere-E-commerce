import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, getCategories } from '../utils/api';
import { FiSearch, FiShield, FiTruck, FiRefreshCw, FiHeadphones, FiArrowRight, FiStar, FiShoppingBag } from 'react-icons/fi';

const CATEGORY_ICONS = {
  Electronics: '🔌',
  Fashion: '👕',
  Home: '🏠',
  Books: '📚',
  Sports: '⚽',
  Beauty: '💄',
};

const FEATURES = [
  { icon: FiTruck, title: 'Free Delivery', desc: 'On orders above ₹499' },
  { icon: FiShield, title: 'Secure Payment', desc: '100% secure transactions' },
  { icon: FiRefreshCw, title: 'Easy Returns', desc: '7-day return policy' },
  { icon: FiHeadphones, title: '24/7 Support', desc: 'Dedicated customer support' },
];

const HERO_SLIDES = [
  {
    title: 'Summer Sale is Live!',
    subtitle: 'Up to 60% off on top brands',
    cta: 'Shop Now',
    gradient: 'from-indigo-600 via-purple-600 to-pink-500',
  },
  {
    title: 'New Arrivals',
    subtitle: 'Discover the latest trends in fashion & electronics',
    cta: 'Explore Now',
    gradient: 'from-emerald-500 via-teal-500 to-cyan-600',
  },
  {
    title: 'Deals of the Day',
    subtitle: 'Limited time offers - Grab them before they\'re gone',
    cta: 'View Deals',
    gradient: 'from-orange-500 via-red-500 to-rose-600',
  },
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    getProducts({ limit: 8, sort: 'newest' }).then((res) => {
      setProducts(res.data.products || []);
    }).catch(() => {});
    getCategories().then((res) => {
      setCategories(Array.isArray(res.data) ? res.data : []);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <section className={`bg-gradient-to-r ${HERO_SLIDES[slideIndex].gradient} text-white relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              {slideIndex === 0 ? '🔥 Hot Deals' : slideIndex === 1 ? '✨ New Collection' : '⚡ Limited Time'}
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-up">
              {HERO_SLIDES[slideIndex].title}
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-8 animate-fade-in-up-delay-1">
              {HERO_SLIDES[slideIndex].subtitle}
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up-delay-2">
              <Link to="/products" className="inline-flex items-center gap-2 bg-white text-gray-900 px-7 py-3.5 rounded-xl font-semibold hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl">
                {HERO_SLIDES[slideIndex].cta} <FiArrowRight />
              </Link>
              <Link to="/products" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 text-white px-7 py-3.5 rounded-xl font-medium hover:bg-white/20 transition-all">
                Browse All <FiSearch />
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlideIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${i === slideIndex ? 'bg-white w-8' : 'bg-white/40 hover:bg-white/60'}`}
            />
          ))}
        </div>
      </section>

      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 -mt-8 relative z-20">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
            {categories.slice(0, 6).map((cat, i) => (
              <Link
                key={cat}
                to={`/products?category=${encodeURIComponent(cat)}`}
                className="bg-white rounded-xl shadow-md hover:shadow-xl p-4 md:p-5 text-center group transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <span className="text-3xl md:text-4xl block mb-2 group-hover:scale-110 transition-transform duration-300">
                  {CATEGORY_ICONS[cat] || '🛍️'}
                </span>
                <span className="text-xs md:text-sm font-medium text-gray-700 group-hover:text-indigo-600 transition-colors">{cat}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4 py-16 md:py-20">
        <div className="flex items-center justify-between mb-8 md:mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">New Arrivals</h2>
            <p className="text-gray-500 mt-1 text-sm md:text-base">Check out our latest products</p>
          </div>
          <Link to="/products" className="hidden sm:flex items-center gap-1.5 text-indigo-600 hover:text-indigo-700 font-medium text-sm transition-colors">
            View All <FiArrowRight size={16} />
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
            {products.map((product, i) => (
              <Link
                key={product._id}
                to={`/product/${product._id}`}
                className="product-card bg-white rounded-xl border border-gray-100 overflow-hidden group shadow-sm hover:shadow-xl"
              >
                <div className="relative bg-gray-50 aspect-square overflow-hidden">
                  {product.images?.[0] ? (
                    <img src={product.images[0]} alt={product.title} className="image-zoom h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-4xl text-gray-300">
                      <FiShoppingBag size={48} />
                    </div>
                  )}
                  {i < 3 && (
                    <span className="absolute top-2 left-2 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
                      NEW
                    </span>
                  )}
                  {(product.rating || 0) >= 4 && (
                    <span className="absolute top-2 right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow flex items-center gap-0.5">
                      <FiStar size={10} fill="currentColor" /> {(product.rating || 0).toFixed(1)}
                    </span>
                  )}
                </div>
                <div className="p-3 md:p-4">
                  <span className="text-[10px] md:text-xs text-gray-400 uppercase tracking-wider font-medium">{product.category}</span>
                  <h3 className="font-medium text-gray-800 text-sm md:text-base leading-tight mt-0.5 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                    {product.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-base md:text-lg font-bold text-indigo-600">₹{product.price}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                <div className="skeleton aspect-square" />
                <div className="p-4 space-y-2">
                  <div className="skeleton h-3 w-16 rounded" />
                  <div className="skeleton h-4 w-full rounded" />
                  <div className="skeleton h-5 w-20 rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 text-center sm:hidden">
          <Link to="/products" className="inline-flex items-center gap-1.5 text-indigo-600 font-medium text-sm">
            View All Products <FiArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Why Shop With Us?</h2>
            <p className="text-gray-500 mt-1 text-sm md:text-base">We provide the best shopping experience</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {FEATURES.map((feature, i) => (
              <div key={i} className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 md:p-7 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-white/60">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon size={24} className="text-indigo-600" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm md:text-base">{feature.title}</h3>
                <p className="text-gray-500 text-xs md:text-sm mt-1">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-indigo-700 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Ready to Start Shopping?</h2>
          <p className="text-indigo-200 mb-7 max-w-lg mx-auto text-sm md:text-base">Join thousands of happy customers and discover amazing products at unbeatable prices.</p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            <Link to="/register" className="bg-white text-indigo-700 px-7 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition-all shadow-lg hover:shadow-xl">
              Get Started Free
            </Link>
            <Link to="/products" className="bg-indigo-600 border border-white/30 text-white px-7 py-3 rounded-xl font-medium hover:bg-indigo-500 transition-all">
              Browse Products
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 text-xl font-extrabold text-white mb-3">
                <span className="bg-indigo-500 text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold">S</span>
                ShopSphere
              </div>
              <p className="text-sm leading-relaxed">Your one-stop shop for everything you need. Quality products, best prices.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3 text-sm">Shop</h4>
              <div className="space-y-2 text-sm">
                <Link to="/products" className="block hover:text-white transition-colors">All Products</Link>
                <Link to="/products?category=Electronics" className="block hover:text-white transition-colors">Electronics</Link>
                <Link to="/products?category=Fashion" className="block hover:text-white transition-colors">Fashion</Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3 text-sm">Support</h4>
              <div className="space-y-2 text-sm">
                <Link to="/contact" className="block hover:text-white transition-colors">Contact Us</Link>
                <Link to="/faq" className="block hover:text-white transition-colors">FAQ</Link>
                <Link to="/shipping" className="block hover:text-white transition-colors">Shipping</Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3 text-sm">Account</h4>
              <div className="space-y-2 text-sm">
                <Link to="/orders" className="block hover:text-white transition-colors">My Orders</Link>
                <Link to="/wishlist" className="block hover:text-white transition-colors">Wishlist</Link>
                <Link to="/cart" className="block hover:text-white transition-colors">Cart</Link>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-6 text-center text-xs">
            <p>&copy; {new Date().getFullYear()} ShopSphere. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
