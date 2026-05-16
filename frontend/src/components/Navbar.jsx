import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import {
  FiShoppingCart, FiHeart, FiUser, FiLogOut, FiPackage,
  FiMenu, FiX, FiSearch, FiChevronDown, FiGrid
} from 'react-icons/fi';

const CATEGORIES = ['Electronics', 'Fashion', 'Home', 'Books', 'Sports', 'Beauty'];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart, wishlist } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
    }
  };

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link to="/" className="flex items-center gap-2 text-xl md:text-2xl font-extrabold text-indigo-700 shrink-0">
              <span className="bg-indigo-700 text-white w-8 h-8 md:w-9 md:h-9 rounded-lg flex items-center justify-center text-sm md:text-base font-bold">S</span>
              ShopSphere
            </Link>

            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-6 lg:mx-10">
              <div className="relative w-full">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search for products, brands and more..."
                  className="w-full pl-11 pr-4 py-2.5 bg-gray-100 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all"
                />
                <button type="submit" className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-indigo-600 text-white px-4 py-1.5 rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors">
                  Search
                </button>
              </div>
            </form>

            <div className="hidden md:flex items-center gap-1 lg:gap-3">
              {user ? (
                <>
                  <Link to="/cart" className="relative p-2 text-gray-600 hover:text-indigo-600 transition-colors rounded-lg hover:bg-gray-50 group">
                    <FiShoppingCart size={22} />
                    {cart.length > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 shadow">
                        {cart.length > 99 ? '99+' : cart.length}
                      </span>
                    )}
                    <span className="text-[10px] block text-center mt-0.5 text-gray-400 group-hover:text-indigo-600">Cart</span>
                  </Link>
                  <Link to="/wishlist" className="relative p-2 text-gray-600 hover:text-indigo-600 transition-colors rounded-lg hover:bg-gray-50 group">
                    <FiHeart size={22} />
                    {wishlist.length > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 shadow">
                        {wishlist.length > 99 ? '99+' : wishlist.length}
                      </span>
                    )}
                    <span className="text-[10px] block text-center mt-0.5 text-gray-400 group-hover:text-indigo-600">Wishlist</span>
                  </Link>

                  <div className="relative">
                    <button
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      className="flex items-center gap-1.5 p-2 text-gray-600 hover:text-indigo-600 transition-colors rounded-lg hover:bg-gray-50 group"
                    >
                      <FiUser size={20} />
                      <span className="text-sm font-medium max-w-[80px] truncate">{user.name}</span>
                      <FiChevronDown size={14} className={`transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
                    </button>

                    {showUserMenu && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setShowUserMenu(false)} />
                        <div className="absolute right-0 top-full mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-20">
                          <div className="px-4 py-2 border-b border-gray-100">
                            <p className="text-sm font-medium text-gray-800">{user.name}</p>
                            <p className="text-xs text-gray-500">{user.email}</p>
                          </div>
                          <Link to="/orders" onClick={() => setShowUserMenu(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                            <FiPackage size={16} /> My Orders
                          </Link>
                          <Link to="/wishlist" onClick={() => setShowUserMenu(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                            <FiHeart size={16} /> My Wishlist
                          </Link>
                          {user.role === 'admin' && (
                            <Link to="/admin" onClick={() => setShowUserMenu(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-t border-gray-100">
                              <FiGrid size={16} /> Admin Dashboard
                            </Link>
                          )}
                          <button
                            onClick={() => { logout(); setShowUserMenu(false); }}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors w-full border-t border-gray-100"
                          >
                            <FiLogOut size={16} /> Logout
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <Link to="/login" className="text-gray-600 hover:text-indigo-600 px-4 py-2 text-sm font-medium transition-colors">
                    Login
                  </Link>
                  <Link to="/register" className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 text-sm font-semibold transition-colors shadow-sm">
                    Sign Up
                  </Link>
                </div>
              )}
            </div>

            <button
              className="md:hidden p-2 text-gray-600 hover:text-indigo-600"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        <div className="hidden md:block border-t border-gray-100 bg-gray-50/80">
          <div className="max-w-7xl mx-auto px-4 flex items-center gap-1 overflow-x-auto scrollbar-hide">
            <Link to="/products" className="flex items-center gap-1 px-3 py-2.5 text-xs font-medium text-gray-600 hover:text-indigo-600 transition-colors whitespace-nowrap nav-link">
              <FiGrid size={14} /> All Categories
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                to={`/products?category=${encodeURIComponent(cat)}`}
                className="px-3 py-2.5 text-xs font-medium text-gray-500 hover:text-indigo-600 transition-colors whitespace-nowrap nav-link"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 shadow-lg max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-3 border-b border-gray-100">
            <form onSubmit={(e) => { handleSearch(e); setMenuOpen(false); }}>
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-100 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                />
              </div>
            </form>
          </div>

          <div className="px-2 py-2">
            <p className="px-3 py-1.5 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Categories</p>
            <Link to="/products" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              <FiGrid size={16} /> All Products
            </Link>
            {CATEGORIES.map((cat) => (
              <Link key={cat} to={`/products?category=${encodeURIComponent(cat)}`} onClick={() => setMenuOpen(false)}
                className="block px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                {cat}
              </Link>
            ))}
          </div>

          <div className="border-t border-gray-100 px-2 py-2">
            {user ? (
              <>
                <div className="px-3 py-2 flex items-center gap-3 border-b border-gray-100 mb-1">
                  <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center">
                    <FiUser size={18} className="text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                </div>
                <Link to="/cart" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                  <FiShoppingCart size={16} /> Cart {cart.length > 0 && `(${cart.length})`}
                </Link>
                <Link to="/wishlist" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                  <FiHeart size={16} /> Wishlist {wishlist.length > 0 && `(${wishlist.length})`}
                </Link>
                <Link to="/orders" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                  <FiPackage size={16} /> Orders
                </Link>
                {user.role === 'admin' && (
                  <Link to="/admin" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                    <FiGrid size={16} /> Admin
                  </Link>
                )}
                <button onClick={() => { logout(); setMenuOpen(false); }} className="flex items-center gap-3 px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors w-full">
                  <FiLogOut size={16} /> Logout
                </button>
              </>
            ) : (
              <div className="flex gap-2 px-3 py-3">
                <Link to="/login" onClick={() => setMenuOpen(false)} className="flex-1 text-center border border-indigo-600 text-indigo-600 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-50 transition-colors">
                  Login
                </Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="flex-1 text-center bg-indigo-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
