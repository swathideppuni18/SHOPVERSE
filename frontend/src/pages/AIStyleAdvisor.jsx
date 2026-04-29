import { useState } from 'react';
import { Sparkles, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { getProductImageUrl } from '../utils/productHelpers';

const STYLE_CATALOG = [
  {
    id: 201,
    name: 'Tailored Navy Blazer',
    price: 129.99,
    category: 'Clothing',
    rating: 4.8,
    stock: 18,
    gender: 'male',
    occasions: ['formal', 'party'],
    colors: ['blue', 'navy'],
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
    description: 'Structured layering piece for polished looks.'
  },
  {
    id: 202,
    name: 'Oxford Shirt',
    price: 59.99,
    category: 'Clothing',
    rating: 4.7,
    stock: 42,
    gender: 'male',
    occasions: ['casual', 'formal'],
    colors: ['white', 'blue'],
    imageUrl: 'https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=900&q=80',
    description: 'Crisp shirt that works for office or dinner.'
  },
  {
    id: 203,
    name: 'Slim Fit Chinos',
    price: 69.99,
    category: 'Clothing',
    rating: 4.6,
    stock: 35,
    gender: 'male',
    occasions: ['casual', 'formal'],
    colors: ['beige', 'khaki', 'brown'],
    imageUrl: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80',
    description: 'Flexible everyday bottoms with a clean silhouette.'
  },
  {
    id: 204,
    name: 'Leather Sneakers',
    price: 89.99,
    category: 'Accessories',
    rating: 4.6,
    stock: 26,
    gender: 'unisex',
    occasions: ['casual', 'sporty'],
    colors: ['white', 'black'],
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    description: 'Clean sneakers that anchor relaxed outfits.'
  },
  {
    id: 205,
    name: 'Minimal Watch',
    price: 149.99,
    category: 'Accessories',
    rating: 4.9,
    stock: 14,
    gender: 'unisex',
    occasions: ['casual', 'formal', 'party'],
    colors: ['silver', 'black'],
    imageUrl: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80',
    description: 'Refined finishing touch for most outfits.'
  },
  {
    id: 206,
    name: 'Aviator Sunglasses',
    price: 79.99,
    category: 'Accessories',
    rating: 4.5,
    stock: 28,
    gender: 'unisex',
    occasions: ['casual', 'party'],
    colors: ['black', 'gold'],
    imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80',
    description: 'Statement accessory with everyday versatility.'
  },
  {
    id: 207,
    name: 'Black Wrap Dress',
    price: 119.99,
    category: 'Clothing',
    rating: 4.8,
    stock: 22,
    gender: 'female',
    occasions: ['formal', 'party'],
    colors: ['black'],
    imageUrl: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
    description: 'Elegant option for evenings and events.'
  },
  {
    id: 208,
    name: 'Floral Midi Dress',
    price: 99.99,
    category: 'Clothing',
    rating: 4.7,
    stock: 30,
    gender: 'female',
    occasions: ['casual', 'party'],
    colors: ['blue', 'red', 'pink'],
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
    description: 'Lightweight dress that reads fresh and versatile.'
  },
  {
    id: 209,
    name: 'Structured Crossbody Bag',
    price: 74.99,
    category: 'Accessories',
    rating: 4.7,
    stock: 20,
    gender: 'female',
    occasions: ['casual', 'party'],
    colors: ['brown', 'black'],
    imageUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
    description: 'Compact bag that adds polish without bulk.'
  },
  {
    id: 210,
    name: 'Silk Scarf',
    price: 34.99,
    category: 'Accessories',
    rating: 4.5,
    stock: 44,
    gender: 'female',
    occasions: ['formal', 'party'],
    colors: ['red', 'blue', 'green'],
    imageUrl: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
    description: 'Easy accent piece to tie a look together.'
  },
  {
    id: 211,
    name: 'Athletic Joggers',
    price: 54.99,
    category: 'Clothing',
    rating: 4.6,
    stock: 38,
    gender: 'unisex',
    occasions: ['sporty', 'casual'],
    colors: ['black', 'gray', 'blue'],
    imageUrl: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80',
    description: 'Comfort-first piece for active days.'
  },
  {
    id: 212,
    name: 'Running Shoes',
    price: 109.99,
    category: 'Accessories',
    rating: 4.8,
    stock: 32,
    gender: 'unisex',
    occasions: ['sporty'],
    colors: ['white', 'black', 'blue'],
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    description: 'Responsive shoes for movement and training.'
  },
  {
    id: 213,
    name: 'Statement Earrings',
    price: 29.99,
    category: 'Accessories',
    rating: 4.6,
    stock: 55,
    gender: 'female',
    occasions: ['party', 'formal'],
    colors: ['gold', 'silver'],
    imageUrl: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80',
    description: 'Small detail with a big visual lift.'
  },
  {
    id: 214,
    name: 'Heritage Cardigan',
    price: 79.99,
    category: 'Clothing',
    rating: 4.6,
    stock: 24,
    gender: 'unisex',
    occasions: ['casual', 'formal'],
    colors: ['green', 'brown', 'cream'],
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
    description: 'Layering piece that feels polished and relaxed.'
  },
  {
    id: 215,
    name: 'Travel Backpack',
    price: 94.99,
    category: 'Accessories',
    rating: 4.7,
    stock: 27,
    gender: 'unisex',
    occasions: ['casual', 'sporty'],
    colors: ['black', 'blue'],
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    description: 'Functional carry for commute or trip days.'
  },
  {
    id: 216,
    name: 'Pearl Necklace',
    price: 49.99,
    category: 'Accessories',
    rating: 4.7,
    stock: 42,
    gender: 'female',
    occasions: ['formal', 'party'],
    colors: ['white', 'gold'],
    imageUrl: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80',
    description: 'Classic jewelry that pairs with dressier looks.'
  }
];

const normalize = (value) => value.toLowerCase().trim();

const matchesGender = (product, selectedGender) => {
  if (selectedGender === 'other') {
    return true;
  }

  return product.gender === selectedGender || product.gender === 'unisex';
};

const matchesCategory = (product, selectedCategory) => {
  if (!selectedCategory) {
    return true;
  }

  return normalize(product.category) === normalize(selectedCategory);
};

const matchesOccasion = (product, selectedOccasion) => product.occasions.includes(selectedOccasion);

const matchesColors = (product, selectedColors) => {
  if (selectedColors.length === 0) {
    return true;
  }

  const productColors = product.colors.map((color) => normalize(color));
  return selectedColors.some((color) => productColors.includes(color));
};

const getMatchScore = (product, formData) => {
  const selectedGender = normalize(formData.gender || 'other');
  const selectedCategory = normalize(formData.category || '');
  const selectedOccasion = normalize(formData.occasion || 'casual');
  const selectedColors = formData.colors.map((color) => normalize(color));

  let score = 0;

  if (matchesGender(product, selectedGender)) {
    score += 5;
  }

  if (matchesCategory(product, selectedCategory)) {
    score += 4;
  }

  if (matchesOccasion(product, selectedOccasion)) {
    score += 4;
  }

  if (matchesColors(product, selectedColors)) {
    score += 3;
  }

  if (product.price <= formData.budget) {
    score += 2;
  } else {
    score -= Math.min(2, (product.price - formData.budget) / 150);
  }

  return score;
};

const generateRecommendations = (formData) => {
  const selectedGender = normalize(formData.gender || 'other');
  const selectedCategory = normalize(formData.category || '');
  const selectedOccasion = normalize(formData.occasion || 'casual');
  const selectedColors = formData.colors.map((color) => normalize(color));

  const strictMatches = STYLE_CATALOG.filter((product) =>
    matchesGender(product, selectedGender)
    && matchesCategory(product, selectedCategory)
    && matchesOccasion(product, selectedOccasion)
    && matchesColors(product, selectedColors)
  );

  const sourceProducts = strictMatches.length > 0
    ? strictMatches
    : STYLE_CATALOG.filter((product) => matchesGender(product, selectedGender));

  return [...sourceProducts]
    .map((product) => ({ ...product, matchScore: getMatchScore(product, formData) }))
    .sort((left, right) => {
      if (right.matchScore !== left.matchScore) {
        return right.matchScore - left.matchScore;
      }

      return Math.abs(left.price - formData.budget) - Math.abs(right.price - formData.budget);
    })
    .slice(0, 5)
    .map(({ matchScore, ...product }) => product);
};

export default function AIStyleAdvisor() {
  const [step, setStep] = useState('form');
  const [loading, setLoading] = useState(false);
  const [suggestedProducts, setSuggestedProducts] = useState([]);
  const [formData, setFormData] = useState({
    gender: '',
    category: 'clothing',
    occasion: 'casual',
    colors: [],
    bodyType: 'average',
    budget: 500,
    season: 'spring'
  });

  const handleFormChange = (field, value) => {
    if (field === 'colors') {
      setFormData({
        ...formData,
        colors: formData.colors.includes(value)
          ? formData.colors.filter(c => c !== value)
          : [...formData.colors, value]
      });
    } else {
      setFormData({
        ...formData,
        [field]: value
      });
    }
  };

  const handleGenerateOutfit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      const suggestions = generateRecommendations(formData);
      console.log('AI advisor input:', formData);
      console.log('AI advisor recommendations:', suggestions);
      setSuggestedProducts(suggestions);
      setStep('results');
      setLoading(false);
    }, 700);
  };

  return (
    <div className="min-h-screen bg-light">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-12">
        <div className="container-custom text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles size={32} />
            <h1 className="text-4xl font-bold">AI Style Advisor</h1>
            <Sparkles size={32} />
          </div>
          <p className="text-lg text-gray-100 max-w-2xl mx-auto">
            Get personalized outfit recommendations powered by AI. Tell us your preferences and let our AI style advisor suggest the perfect combination for you!
          </p>
        </div>
      </section>

      <div className="container-custom py-12">
        {step === 'form' ? (
          // Form Step
          <div className="max-w-2xl mx-auto">
            <div className="card bg-white">
              <h2 className="text-2xl font-bold mb-8 text-center">Let's Create Your Style Profile</h2>

              <form onSubmit={handleGenerateOutfit} className="space-y-8">
                {/* Gender Selection */}
                <div>
                  <label className="block text-lg font-semibold mb-4">Gender</label>
                  <div className="grid grid-cols-3 gap-4">
                    {['Male', 'Female', 'Other'].map(option => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleFormChange('gender', option)}
                        className={`p-4 rounded-lg border-2 transition ${
                          formData.gender === option
                            ? 'border-primary bg-primary/10'
                            : 'border-gray-300 hover:border-primary'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Occasion Selection */}
                <div>
                  <label className="block text-lg font-semibold mb-4">Occasion</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {['casual', 'formal', 'party', 'sporty'].map(option => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleFormChange('occasion', option)}
                        className={`p-4 rounded-lg border-2 transition capitalize ${
                          formData.occasion === option
                            ? 'border-primary bg-primary/10'
                            : 'border-gray-300 hover:border-primary'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Category Selection */}
                <div>
                  <label className="block text-lg font-semibold mb-4">Category</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {['clothing', 'accessories', 'shoes'].map(option => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleFormChange('category', option)}
                        className={`p-4 rounded-lg border-2 transition capitalize ${
                          formData.category === option
                            ? 'border-primary bg-primary/10'
                            : 'border-gray-300 hover:border-primary'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Preferences */}
                <div>
                  <label className="block text-lg font-semibold mb-4">Preferred Colors (Multi-select)</label>
                  <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                    {['Black', 'White', 'Blue', 'Red', 'Green', 'Brown'].map(color => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => handleFormChange('colors', color)}
                        className={`p-3 rounded-lg border-2 transition capitalize ${
                          formData.colors.includes(color)
                            ? 'border-primary bg-primary/10'
                            : 'border-gray-300 hover:border-primary'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Body Type */}
                <div>
                  <label className="block text-lg font-semibold mb-4">Body Type</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {['Slim', 'Athletic', 'Average', 'Curvy'].map(option => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleFormChange('bodyType', option)}
                        className={`p-4 rounded-lg border-2 transition ${
                          formData.bodyType === option
                            ? 'border-primary bg-primary/10'
                            : 'border-gray-300 hover:border-primary'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-lg font-semibold mb-4">
                    Budget: ${formData.budget}
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="1000"
                    step="50"
                    value={formData.budget}
                    onChange={(e) => handleFormChange('budget', parseInt(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600 mt-2">
                    <span>$50</span>
                    <span>$1000</span>
                  </div>
                </div>

                {/* Season */}
                <div>
                  <label className="block text-lg font-semibold mb-4">Season</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {['Spring', 'Summer', 'Fall', 'Winter'].map(season => (
                      <button
                        key={season}
                        type="button"
                        onClick={() => handleFormChange('season', season)}
                        className={`p-4 rounded-lg border-2 transition capitalize ${
                          formData.season === season
                            ? 'border-primary bg-primary/10'
                            : 'border-gray-300 hover:border-primary'
                        }`}
                      >
                        {season}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex gap-4">
                  <button
                    type="submit"
                    disabled={loading || !formData.gender}
                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                  >
                    <Sparkles size={20} />
                    {loading ? 'Generating Recommendations...' : 'Generate Outfit'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          // Results Step
          <div>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold">
                ✨ Your Recommended Outfit
              </h2>
              <button
                onClick={() => setStep('form')}
                className="btn-outline"
              >
                Try Again
              </button>
            </div>

            <>
              <div className="mb-8 card bg-white">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {suggestedProducts.map((product) => (
                    <div key={product.id} className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                        <img
                          src={getProductImageUrl(product)}
                          alt={product.name}
                          className="h-36 w-full object-cover"
                          onError={(e) => { e.currentTarget.src = '/placeholder.svg'; }}
                        />
                      <div className="p-3">
                        <h3 className="font-semibold text-sm line-clamp-2">{product.name}</h3>
                        <p className="text-primary font-bold">${product.price.toFixed(2)}</p>
                        <span className="text-xs text-gray-600">{product.category}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {suggestedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              <div className="mt-8 text-center">
                <button onClick={() => setStep('form')} className="btn-primary text-lg">
                  <ChevronRight className="inline mr-2" size={20} />
                  Customize Another Outfit
                </button>
              </div>
            </>
          </div>
        )}
      </div>
    </div>
  );
}
