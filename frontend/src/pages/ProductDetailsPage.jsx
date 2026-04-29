import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';
import { getProductImageUrl } from '../utils/productHelpers';
import { Heart, ShoppingCart, Star, Minus, Plus } from 'lucide-react';
import api from '../api/client';
import ProductCard from '../components/ProductCard';
import { useAuth } from '../context/AuthContext';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [addingToCart, setAddingToCart] = useState(false);
  const [wishLoading, setWishLoading] = useState(false);

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/products/${id}`);
      setProduct({
        ...response.data,
        image: response.data.image || response.data.imageUrl,
      });

      // Fetch related products
      try {
        const relatedRes = await api.get('/products?limit=4');
        const filtered = (relatedRes.data.content || relatedRes.data || [])
          .map((item) => ({ ...item, image: item.image || item.imageUrl }))
          .filter(p => p.id !== response.data.id);
        setRelatedProducts(filtered.slice(0, 4));
      } catch (err) {
        console.error('Error fetching related products:', err);
      }
    } catch (err) {
      console.error('Error fetching product:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      setAddingToCart(true);
      await addToCart(product.id, quantity);
      setQuantity(1);
      addToast(`${product.name} added to cart`, 'success');
    } catch (err) {
      if (err?.code === 'AUTH_REQUIRED') {
        navigate('/login');
        return;
      }

      console.error('Error adding to cart:', err);
      addToast('Unable to add item to cart', 'error');
    } finally {
      setAddingToCart(false);
    }
  };

  const handleWishlistToggle = () => {
    setWishLoading(true);
    try {
      const result = toggleWishlist(product);
      addToast(result.saved ? 'Added to wishlist' : 'Removed from wishlist', 'success');
    } finally {
      setWishLoading(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-light py-12 text-center">Loading product...</div>;
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-light py-12">
        <div className="container-custom text-center">
          <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
          <button onClick={() => navigate('/products')} className="btn-primary">
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const stars = Array.from({ length: 5 }, (_, i) => i < Math.floor(product.rating || 4));

  return (
    <div className="min-h-screen bg-light py-12">
      <div className="container-custom">
        {/* Breadcrumb */}
        <div className="mb-8 text-sm">
          <button onClick={() => navigate('/')} className="text-primary hover:underline">
            Home
          </button>
          <span className="mx-2 text-gray-600">/</span>
          <button onClick={() => navigate('/products')} className="text-primary hover:underline">
            Products
          </button>
          <span className="mx-2 text-gray-600">/</span>
          <span className="text-gray-800">{product.name}</span>
        </div>

        {/* Product Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Image */}
          <div className="card overflow-hidden">
            <img
              src={getProductImageUrl(product)}
              alt={product.name}
              className="w-full h-96 object-cover"
              onError={(event) => {
                event.currentTarget.src = '/placeholder.svg';
              }}
            />
          </div>

          {/* Details */}
          <div>
            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-1">
                {stars.map((filled, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={filled ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                  />
                ))}
              </div>
              <span className="text-gray-600">({product.rating || 4}/5)</span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <p className="text-4xl font-bold text-primary mb-2">${product.price?.toFixed(2) || '0.00'}</p>
              <p className="text-gray-600">{product.category || 'Uncategorized'}</p>
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              {product.stock > 0 ? (
                <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                  In Stock
                </span>
              ) : (
                <span className="inline-block px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-semibold">
                  Out of Stock
                </span>
              )}
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-gray-700">{product.description || 'No description available'}</p>
            </div>

            {/* Quantity Selector */}
            {product.stock > 0 && (
              <>
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Quantity</label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 bg-gray-200 rounded hover:bg-gray-300"
                    >
                      <Minus size={20} />
                    </button>
                    <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="p-2 bg-gray-200 rounded hover:bg-gray-300"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  disabled={addingToCart}
                  className="btn-primary w-full flex items-center justify-center gap-2 mb-4"
                >
                  <ShoppingCart size={20} />
                  {addingToCart ? 'Adding...' : 'Add to Cart'}
                </button>

                <button
                  onClick={handleWishlistToggle}
                  disabled={wishLoading}
                  className="btn-outline w-full flex items-center justify-center gap-2 mb-4"
                >
                  <Heart size={18} className={isInWishlist(product.id) ? 'fill-current' : ''} />
                  {isInWishlist(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                </button>
              </>
            )}

            {/* Buy Now Button */}
            <button className="btn-secondary w-full">
              Buy Now
            </button>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(relProduct => (
                <ProductCard key={relProduct.id} product={relProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
