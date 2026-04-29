import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Sparkles, Zap, TrendingUp } from 'lucide-react';
import api from '../api/client';
import ProductCard from '../components/ProductCard';

const CATEGORY_CARDS = [
  {
    name: 'Electronics',
    value: 'electronics',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Clothing',
    value: 'clothing',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Home & Garden',
    value: 'home-garden',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Accessories',
    value: 'accessories',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80'
  }
];

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/products?limit=12');
      const data = response.data.content || response.data || [];
      setProducts(
        data.map((product) => ({
          ...product,
          image: product.image || product.imageUrl,
        }))
      );
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const featuredProducts = products.slice(0, 4);

  return (
    <div className="bg-light">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary via-secondary to-primary text-white py-12 sm:py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                Welcome to Sales Savvy
              </h1>
              <p className="text-lg text-gray-100 mb-8">
                Discover amazing products at unbeatable prices. Shop with confidence, save with style.
              </p>
              <div className="flex gap-4 flex-wrap">
                <button
                  onClick={() => navigate('/products')}
                  className="bg-white text-primary font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition"
                >
                  Shop Now
                </button>
                <button
                  onClick={() => navigate('/ai-advisor')}
                  className="border-2 border-white text-white font-bold px-8 py-3 rounded-lg hover:bg-white/10 transition flex items-center gap-2"
                >
                  <Sparkles size={20} /> Try AI Advisor
                </button>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="relative overflow-hidden rounded-[2rem] shadow-2xl border border-white/20">
                <img
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80"
                  alt="Curated shopping collection"
                  className="h-[380px] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur text-sm mb-3">
                    <ShoppingCart size={16} /> Curated picks, fast checkout
                  </div>
                  <p className="text-2xl font-semibold max-w-sm">Shop Smart, Save More</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card text-center p-8">
              <Zap className="mx-auto mb-4 text-primary" size={40} />
              <h3 className="font-bold text-lg mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Get your orders delivered in 2-3 business days</p>
            </div>
            <div className="card text-center p-8">
              <TrendingUp className="mx-auto mb-4 text-secondary" size={40} />
              <h3 className="font-bold text-lg mb-2">Best Prices</h3>
              <p className="text-gray-600">Compare prices and save up to 50% on select items</p>
            </div>
            <div className="card text-center p-8">
              <Sparkles className="mx-auto mb-4 text-primary" size={40} />
              <h3 className="font-bold text-lg mb-2">AI Shopping</h3>
              <p className="text-gray-600">Get personalized recommendations from our AI advisor</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-8">Shop by Category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {CATEGORY_CARDS.map((cat) => (
              <button
                key={cat.name}
                onClick={() => navigate(`/products?category=${cat.value}`)}
                className="group overflow-hidden rounded-3xl text-left shadow-lg border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-lg font-bold">{cat.name}</p>
                    <p className="text-sm text-gray-200">Browse curated picks</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-8">Featured Products</h2>
          {loading ? (
            <p className="text-center text-gray-600 py-12">Loading products...</p>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <div className="text-center">
                <button
                  onClick={() => navigate('/products')}
                  className="btn-primary"
                >
                  View All Products
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-dark text-white py-12">
        <div className="container-custom max-w-md">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Stay Updated</h2>
            <p className="text-gray-300 mb-6">
              Subscribe to our newsletter for exclusive deals and new arrivals
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="input-field flex-1"
              />
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
