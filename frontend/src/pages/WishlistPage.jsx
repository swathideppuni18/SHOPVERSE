import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';
import { getProductImageUrl } from '../utils/productHelpers';

export default function WishlistPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const handleMoveToCart = async (product) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await addToCart(product.id, 1);
      removeFromWishlist(product.id);
      addToast(`${product.name} moved to cart`, 'success');
    } catch (error) {
      if (error?.code === 'AUTH_REQUIRED') {
        navigate('/login');
        return;
      }

      addToast('Unable to move item to cart', 'error');
    }
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-light py-12">
        <div className="container-custom text-center max-w-2xl">
          <div className="card p-10">
            <Heart size={48} className="mx-auto mb-4 text-primary" />
            <h1 className="text-3xl font-bold mb-3">Your Wishlist is Empty</h1>
            <p className="text-gray-600 mb-8">Save products you like and come back to them later.</p>
            <Link to="/products" className="btn-primary inline-flex items-center gap-2">
              <ShoppingCart size={18} /> Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light py-12">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Wishlist</h1>
            <p className="text-sm text-gray-600 mt-1">{wishlist.length} saved item{wishlist.length === 1 ? '' : 's'}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {wishlist.map((product) => (
            <div key={product.id} className="card overflow-hidden group hover:-translate-y-1 transition-transform duration-200">
              <div className="relative h-56 overflow-hidden cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
                <img
                  src={getProductImageUrl(product)}
                  alt={product.name}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(event) => {
                    event.currentTarget.src = '/placeholder.svg';
                  }}
                />
              </div>
              <div className="p-4">
                <h2 className="font-semibold text-lg line-clamp-2 mb-2">{product.name}</h2>
                <p className="text-sm text-gray-600 line-clamp-2 mb-4">{product.description}</p>
                <p className="text-2xl font-bold mb-4">${Number(product.price || 0).toFixed(2)}</p>
                <div className="flex flex-col gap-2">
                  <button onClick={() => handleMoveToCart(product)} className="btn-primary inline-flex items-center justify-center gap-2">
                    <ShoppingCart size={16} /> Move to Cart
                  </button>
                  <button onClick={() => removeFromWishlist(product.id)} className="btn-outline inline-flex items-center justify-center gap-2">
                    <Trash2 size={16} /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
