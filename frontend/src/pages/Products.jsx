import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getProducts, getCategories, addToCart, addToWishlist } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FiSearch, FiStar, FiShoppingCart, FiHeart, FiSliders, FiX, FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import toast from 'react-hot-toast';

function FilterContent({ filters, categories, onFilter, onClear, hasActiveFilters }) {
  return (
    <div className="space-y-5">
      <div className="hidden md:block">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input type="text" value={filters.search} onChange={(e) => onFilter('search', e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all"
            placeholder="Search..." />
        </div>
      </div>

      <div>
        <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">Category</h4>
        <div className="space-y-1">
          <button onClick={() => onFilter('category', '')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${!filters.category ? 'bg-indigo-50 text-indigo-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
            All Categories
          </button>
          {categories.map((cat) => (
            <button key={cat} onClick={() => onFilter('category', cat)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${filters.category === cat ? 'bg-indigo-50 text-indigo-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100 pt-4">
        <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">Price Range</h4>
        <div className="flex items-center gap-2">
          <input type="number" placeholder="Min" value={filters.minPrice} onChange={(e) => onFilter('minPrice', e.target.value)}
            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm" />
          <span className="text-gray-400">-</span>
          <input type="number" placeholder="Max" value={filters.maxPrice} onChange={(e) => onFilter('maxPrice', e.target.value)}
            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm" />
        </div>
      </div>

      <div className="border-t border-gray-100 pt-4">
        <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">Rating</h4>
        <div className="space-y-1">
          {[4, 3, 2].map((r) => (
            <button key={r} onClick={() => onFilter('rating', filters.rating === String(r) ? '' : String(r))}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${filters.rating === String(r) ? 'bg-indigo-50 text-indigo-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <FiStar key={i} size={14} fill={i < r ? 'currentColor' : 'none'} />)}
              </div>
              <span className="text-gray-500">& up</span>
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100 pt-4">
        <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">Sort By</h4>
        <select value={filters.sort} onChange={(e) => onFilter('sort', e.target.value)}
          className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm">
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {hasActiveFilters && (
        <button onClick={onClear} className="w-full text-center text-sm text-red-500 hover:text-red-600 font-medium py-2 border-t border-gray-100 transition-colors">
          Clear All Filters
        </button>
      )}
    </div>
  );
}

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    minPrice: '',
    maxPrice: '',
    rating: '',
    sort: 'newest',
    page: 1,
  });
  const { user } = useAuth();
  const { setCart, setWishlist } = useCart();

  useEffect(() => {
    getCategories().then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    const params = {};
    Object.entries(filters).forEach(([key, val]) => { if (val) params[key] = val; });
    getProducts(params).then((res) => {
      setProducts(res.data.products);
      setTotal(res.data.total);
    }).catch(() => {}).finally(() => setLoading(false));
  }, [filters]);

  const handleFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value); else params.delete(key);
    setSearchParams(params);
  };

  const clearFilters = () => {
    setFilters({ search: '', category: '', minPrice: '', maxPrice: '', rating: '', sort: 'newest', page: 1 });
    setSearchParams({});
  };

  const handleQuickAddToCart = async (e, productId) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { toast.error('Please login first'); return; }
    try {
      const res = await addToCart({ productId });
      setCart(res.data);
      toast.success('Added to cart!');
    } catch { toast.error('Failed to add'); }
  };

  const handleQuickWishlist = async (e, productId) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { toast.error('Please login first'); return; }
    try {
      const res = await addToWishlist({ productId });
      setWishlist(res.data);
      toast.success('Added to wishlist!');
    } catch { toast.error('Failed'); }
  };

  const pages = Math.ceil(total / 12);
  const hasActiveFilters = filters.search || filters.category || filters.minPrice || filters.maxPrice || filters.rating;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-sm text-gray-500 mt-0.5">{total} product{total !== 1 ? 's' : ''} found</p>
        </div>
        <div className="flex items-center gap-3">
          <select value={filters.sort} onChange={(e) => handleFilter('sort', e.target.value)}
            className="hidden md:block px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm">
            <option value="newest">Sort: Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
          <button onClick={() => setShowMobileFilters(true)} className="md:hidden flex items-center gap-1.5 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
            <FiSliders size={16} /> Filters
          </button>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {filters.search && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-medium">
              Search: &quot;{filters.search}&quot;
              <button onClick={() => handleFilter('search', '')}><FiX size={14} /></button>
            </span>
          )}
          {filters.category && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-medium">
              {filters.category}
              <button onClick={() => handleFilter('category', '')}><FiX size={14} /></button>
            </span>
          )}
          {(filters.minPrice || filters.maxPrice) && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-medium">
              ₹{filters.minPrice || '0'} - ₹{filters.maxPrice || '∞'}
              <button onClick={() => { handleFilter('minPrice', ''); handleFilter('maxPrice', ''); }}><FiX size={14} /></button>
            </span>
          )}
          {filters.rating && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-medium">
              {filters.rating}+ Stars
              <button onClick={() => handleFilter('rating', '')}><FiX size={14} /></button>
            </span>
          )}
        </div>
      )}

      <div className="flex gap-6">
        <aside className="hidden md:block w-56 lg:w-64 shrink-0">
          <div className="bg-white rounded-xl border border-gray-200 p-4 lg:p-5 sticky top-24">
            <FilterContent
              filters={filters}
              categories={categories}
              onFilter={handleFilter}
              onClear={clearFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                  <div className="skeleton aspect-square" />
                  <div className="p-3 md:p-4 space-y-2">
                    <div className="skeleton h-3 w-16 rounded" />
                    <div className="skeleton h-4 w-full rounded" />
                    <div className="skeleton h-4 w-3/4 rounded" />
                    <div className="skeleton h-5 w-20 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <FiSearch className="text-5xl text-gray-200 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-1">No products found</h3>
              <p className="text-gray-500 text-sm mb-4">Try adjusting your search or filter criteria</p>
              {hasActiveFilters && (
                <button onClick={clearFilters} className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">
                  Clear all filters
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                {products.map((product) => (
                  <div key={product._id} className="product-card bg-white rounded-xl border border-gray-100 overflow-hidden group shadow-sm hover:shadow-xl relative">
                    <Link to={`/product/${product._id}`}>
                      <div className="relative bg-gray-50 aspect-square overflow-hidden">
                        {product.images?.[0] ? (
                          <img src={product.images[0]} alt={product.title} className="image-zoom h-full w-full object-cover" />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center">
                            <FiShoppingCart size={40} className="text-gray-300" />
                          </div>
                        )}
                        <div className="absolute top-2 left-2 flex flex-col gap-1">
                          {(product.rating || 0) >= 4.5 && (
                            <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">BESTSELLER</span>
                          )}
                        </div>
                      </div>
                    </Link>

                    <div className="quick-actions absolute top-2 right-2 flex flex-col gap-1.5">
                      <button onClick={(e) => handleQuickWishlist(e, product._id)}
                        className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-white hover:text-red-500 transition-all text-gray-400">
                        <FiHeart size={15} />
                      </button>
                    </div>

                    <div className="p-3 md:p-4">
                      <span className="text-[10px] md:text-xs text-gray-400 uppercase tracking-wider font-medium">{product.category}</span>
                      <Link to={`/product/${product._id}`}>
                        <h3 className="font-medium text-gray-800 text-sm md:text-base leading-tight mt-0.5 line-clamp-2 hover:text-indigo-600 transition-colors">
                          {product.title}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-2 mt-1.5">
                        <div className="flex items-center gap-1">
                          <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                              <FiStar key={i} size={12} fill={i < Math.round(product.rating || 0) ? 'currentColor' : 'none'} />
                            ))}
                          </div>
                          <span className="text-[11px] text-gray-500 font-medium">({product.rating || 'N/A'})</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-base md:text-lg font-bold text-indigo-600">₹{product.price}</span>
                      </div>
                      <button
                        onClick={(e) => handleQuickAddToCart(e, product._id)}
                        className="mt-2.5 w-full flex items-center justify-center gap-1.5 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 text-xs md:text-sm font-medium transition-all active:scale-95"
                      >
                        <FiShoppingCart size={14} /> Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {pages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8 md:mt-10">
                  <button
                    onClick={() => setFilters((prev) => ({ ...prev, page: Math.max(1, prev.page - 1) }))}
                    disabled={filters.page <= 1}
                    className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <FiArrowLeft size={16} /> Prev
                  </button>
                  {Array.from({ length: Math.min(pages, 7) }, (_, i) => {
                    let pageNum;
                    if (pages <= 7) {
                      pageNum = i + 1;
                    } else if (filters.page <= 4) {
                      pageNum = i + 1;
                    } else if (filters.page >= pages - 3) {
                      pageNum = pages - 6 + i;
                    } else {
                      pageNum = filters.page - 3 + i;
                    }
                    return (
                      <button key={pageNum} onClick={() => setFilters((prev) => ({ ...prev, page: pageNum }))}
                        className={`min-w-[36px] h-9 rounded-lg text-sm font-medium transition-all ${filters.page === pageNum ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}>
                        {pageNum}
                      </button>
                    );
                  })}
                  <button
                    onClick={() => setFilters((prev) => ({ ...prev, page: Math.min(pages, prev.page + 1) }))}
                    disabled={filters.page >= pages}
                    className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    Next <FiArrowRight size={16} />
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {showMobileFilters && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowMobileFilters(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-100 sticky top-0 bg-white z-10">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2"><FiSliders size={16} /> Filters</h3>
              <button onClick={() => setShowMobileFilters(false)} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                <FiX size={20} />
              </button>
            </div>
            <div className="p-4">
              <FilterContent
                filters={filters}
                categories={categories}
                onFilter={handleFilter}
                onClear={clearFilters}
                hasActiveFilters={hasActiveFilters}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
