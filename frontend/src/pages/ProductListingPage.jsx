import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import api from '../api/client';
import { Filter, X } from 'lucide-react';
import { matchesCategory } from '../utils/productHelpers';

const CATEGORY_OPTIONS = [
  { label: 'All Categories', value: '' },
  { label: 'Electronics', value: 'electronics' },
  { label: 'Clothing', value: 'clothing' },
  { label: 'Home & Garden', value: 'home-garden' },
  { label: 'Accessories', value: 'accessories' }
];

const PRICE_LIMIT = 1000;

export default function ProductListingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: '',
    minPrice: 0,
    maxPrice: PRICE_LIMIT,
    rating: 0,
    search: ''
  });

  useEffect(() => {
    setFilters({
      category: searchParams.get('category') || '',
      minPrice: Number(searchParams.get('minPrice') || 0),
      maxPrice: Number(searchParams.get('maxPrice') || PRICE_LIMIT),
      rating: Number(searchParams.get('rating') || 0),
      search: searchParams.get('search') || ''
    });
  }, [searchParams]);

  const updateSearchParams = (nextFilters) => {
    const params = new URLSearchParams();

    if (nextFilters.search) {
      params.set('search', nextFilters.search);
    }

    if (nextFilters.category) {
      params.set('category', nextFilters.category);
    }

    if (nextFilters.minPrice > 0) {
      params.set('minPrice', String(nextFilters.minPrice));
    }

    if (nextFilters.maxPrice < PRICE_LIMIT) {
      params.set('maxPrice', String(nextFilters.maxPrice));
    }

    if (nextFilters.rating > 0) {
      params.set('rating', String(nextFilters.rating));
    }

    setSearchParams(params, { replace: true });
  };

  const updateFilter = (key, value) => {
    setFilters((currentFilters) => {
      const nextFilters = { ...currentFilters, [key]: value };
      if (key === 'category') {
        navigate(value ? `/products?category=${value}` : '/products');
      } else {
        updateSearchParams(nextFilters);
      }
      return nextFilters;
    });
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.minPrice > 0) params.append('minPrice', String(filters.minPrice));
      if (filters.maxPrice < PRICE_LIMIT) params.append('maxPrice', String(filters.maxPrice));
      if (filters.rating > 0) params.append('rating', String(filters.rating));
      const queryString = params.toString();
      const response = await api.get(`/products${queryString ? `?${queryString}` : ''}`);
      const data = response.data.content || response.data || [];
      const normalized = Array.isArray(data)
        ? data.map((product) => ({
            ...product,
            image: product.image || product.imageUrl,
          }))
        : [];
      setProducts(normalized);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to load products. Please try again.');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [filters.search, filters.minPrice, filters.maxPrice, filters.rating, filters.category]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const price = Number(product.price || 0);
      const rating = Number(product.rating || 0);

      return (
        matchesCategory(product.category, filters.category) &&
        price >= filters.minPrice &&
        price <= filters.maxPrice &&
        rating >= filters.rating
      );
    });
  }, [products, filters]);

  return (
    <div className="min-h-screen bg-light">
      <div className="container-custom py-8">
        {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold">Products</h1>
              <p className="text-sm text-gray-600 mt-1">Filter by category, price, and rating</p>
            </div>
          <button
            className="md:hidden btn-primary flex items-center gap-2"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={20} /> Filters
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className={`md:col-span-1 ${showFilters ? 'block' : 'hidden md:block'}`}>
            <div className="card p-6">
              <div className="flex justify-between items-center mb-4 md:hidden">
                <h2 className="font-bold">Filters</h2>
                <button onClick={() => setShowFilters(false)}>
                  <X size={20} />
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Category</h3>
                <div className="flex flex-wrap gap-2">
                  {CATEGORY_OPTIONS.map((categoryOption) => (
                    <button
                      key={categoryOption.value || 'all'}
                      type="button"
                      onClick={() => updateFilter('category', categoryOption.value)}
                      className={`px-3 py-2 rounded-full text-sm border transition ${
                        filters.category === categoryOption.value
                          ? 'bg-primary text-dark border-primary'
                          : 'border-gray-300 hover:border-primary hover:text-primary'
                      }`}
                    >
                      {categoryOption.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Price Range</h3>
                <label className="block text-sm text-gray-600 mb-2">Minimum</label>
                <input
                  type="range"
                  min="0"
                  max={PRICE_LIMIT}
                  step="10"
                  value={filters.minPrice}
                  onChange={(e) => {
                    const nextMinPrice = Math.min(Number(e.target.value), filters.maxPrice);
                    updateFilter('minPrice', nextMinPrice);
                  }}
                  className="w-full"
                />
                <label className="block text-sm text-gray-600 mt-4 mb-2">Maximum</label>
                <input
                  type="range"
                  min="0"
                  max={PRICE_LIMIT}
                  step="10"
                  value={filters.maxPrice}
                  onChange={(e) => {
                    const nextMaxPrice = Math.max(Number(e.target.value), filters.minPrice);
                    updateFilter('maxPrice', nextMaxPrice);
                  }}
                  className="w-full"
                />
                <p className="text-sm text-gray-600 mt-2">
                  ${filters.minPrice} - ${filters.maxPrice}
                </p>
              </div>

              {/* Rating Filter */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Rating</h3>
                {[4, 3.5, 3, 0].map(rating => (
                  <label key={rating} className="flex items-center gap-2 mb-2">
                    <input
                      type="radio"
                      name="rating"
                      checked={filters.rating === rating}
                      onChange={() => updateFilter('rating', rating)}
                    />
                    <span>{rating === 0 ? 'All' : `${rating}+ stars`}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="md:col-span-3">
            {loading ? (
              <div className="flex justify-center py-16">
                <div className="h-10 w-10 rounded-full border-4 border-primary border-t-transparent animate-spin" />
              </div>
            ) : error ? (
              <div className="card text-center py-12 text-red-600">{error}</div>
            ) : filteredProducts.length === 0 ? (
              <p className="text-center py-12 text-gray-600">No products found</p>
            ) : (
              <>
                <p className="text-sm text-gray-600 mb-4">Showing {Math.min(filteredProducts.length, 50)} of {filteredProducts.length} products</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.slice(0, 50).map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
