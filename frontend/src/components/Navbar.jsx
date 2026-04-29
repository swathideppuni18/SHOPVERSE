import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Heart, ShoppingCart, Search, Menu, X, LogOut } from 'lucide-react';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-dark text-white shadow-lg">
      {/* Main Bar */}
      <div className="bg-dark border-b border-gray-700">
        <div className="container-custom flex items-center justify-between py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="bg-primary text-dark rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg">
              SS
            </div>
            <div className="hidden sm:block">
              <p className="text-primary font-bold text-lg">Sales Savvy</p>
              <p className="text-xs text-gray-300">Shop smart. Spend wise.</p>
            </div>
          </Link>

          {/* Search Bar - Hidden on mobile */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 mx-6">
            <div className="w-full flex">
              <input
                type="text"
                placeholder="Search products, brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 rounded-l-lg focus:outline-none text-black text-sm"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-primary rounded-r-lg hover:bg-orange-600 transition font-semibold"
              >
                <Search size={18} />
              </button>
            </div>
          </form>

          {/* Right Side */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-300">Hello,</span>
                    <span className="font-semibold">{user?.name || 'User'}</span>
                  </div>
                  <Link
                    to="/orders"
                    className="hover:text-primary transition text-sm"
                  >
                    Orders
                  </Link>
                  <Link
                    to="/wishlist"
                    className="relative hover:text-primary transition p-2 bg-dark hover:bg-gray-800 rounded-lg"
                    title="Wishlist"
                  >
                    <Heart size={20} />
                    {wishlistCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-primary text-dark text-[10px] font-bold rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
                        {wishlistCount}
                      </span>
                    )}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="hover:text-primary transition flex items-center gap-1 text-sm"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="btn-outline text-xs"
                  >
                    Sign In
                  </Link>
                </>
              )}

              {/* Cart */}
              <Link
                to="/cart"
                className="relative hover:text-primary transition p-2 bg-dark hover:bg-gray-800 rounded-lg"
                title="Shopping Cart"
              >
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-dark text-[10px] font-bold rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>

            {/* Mobile Cart Icon */}
            <div className="flex items-center gap-1 md:hidden">
              <Link to="/wishlist" className="relative p-2 hover:text-primary transition" title="Wishlist">
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-dark text-[10px] font-bold rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <Link
                to="/cart"
                className="relative p-2 hover:text-primary transition"
              >
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-dark text-[10px] font-bold rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-dark border-t border-gray-700 py-4">
          <div className="container-custom flex flex-col gap-4">
            {/* Mobile Search */}
            <form onSubmit={handleSearch}>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg focus:outline-none text-black text-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary rounded-lg hover:bg-orange-600 transition"
                >
                  <Search size={18} />
                </button>
              </div>
            </form>

            {/* Mobile Links */}
            <Link
              to="/products"
              className="hover:text-primary transition py-2 border-b border-gray-700"
              onClick={() => setIsMenuOpen(false)}
            >
              All Products
            </Link>
            <Link
              to="/wishlist"
              className="hover:text-primary transition py-2 border-b border-gray-700"
              onClick={() => setIsMenuOpen(false)}
            >
              Wishlist ({wishlistCount})
            </Link>

            {isAuthenticated ? (
              <>
                <div className="py-2 border-b border-gray-700">
                  <p className="text-sm text-gray-300">Account</p>
                  <p className="font-semibold">{user?.name}</p>
                </div>
                <Link
                  to="/orders"
                  className="hover:text-primary transition py-2 border-b border-gray-700"
                  onClick={() => setIsMenuOpen(false)}
                >
                  My Orders
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn-primary text-left w-full justify-start"
                >
                  <LogOut size={16} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="btn-primary text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="btn-outline text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Create Account
                </Link>
              </>
            )}
          </div>
        </div>
      )}

      {/* Category Bar */}
      <div className="hidden sm:block bg-dark border-t border-gray-700">
        <div className="container-custom flex gap-2 md:gap-6 overflow-x-auto py-2 text-sm scrollbar-hide">
          <Link
            to="/products"
            className="hover:text-primary transition whitespace-nowrap py-1 px-2 hover:bg-gray-800 rounded"
          >
            All
          </Link>
          <Link
            to="/products?category=electronics"
            className="hover:text-primary transition whitespace-nowrap py-1 px-2 hover:bg-gray-800 rounded"
          >
            Electronics
          </Link>
          <Link
            to="/products?category=clothing"
            className="hover:text-primary transition whitespace-nowrap py-1 px-2 hover:bg-gray-800 rounded"
          >
            Clothing
          </Link>
          <Link
            to="/products?category=home-garden"
            className="hover:text-primary transition whitespace-nowrap py-1 px-2 hover:bg-gray-800 rounded"
          >
            Home & Garden
          </Link>
          <Link
            to="/products?category=accessories"
            className="hover:text-primary transition whitespace-nowrap py-1 px-2 hover:bg-gray-800 rounded"
          >
            Accessories
          </Link>
          <Link
            to="/ai-advisor"
            className="whitespace-nowrap py-1 px-2 rounded bg-primary text-dark font-semibold hover:bg-orange-600 transition"
          >
            ✨ AI Style Advisor
          </Link>
        </div>
      </div>
    </nav>
  );
}
