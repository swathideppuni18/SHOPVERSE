import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { useWishlist } from "../context/WishlistContext";
import { getCategoryLabel, getProductImageUrl } from "../utils/productHelpers";
import { Heart, Star, ShoppingCart, AlertCircle } from "lucide-react";
import { useState } from "react";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToast } = useToast();
  const [isAdding, setIsAdding] = useState(false);
  const [isWishing, setIsWishing] = useState(false);
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    
    setIsAdding(true);
    try {
      await addToCart(product.id, 1);
      addToast(`${product.name} added to cart`, "success");
    } catch (error) {
      if (error?.code === "AUTH_REQUIRED") {
        navigate("/login");
        return;
      }

      addToast("Unable to add item to cart", "error");
    } finally {
      setIsAdding(false);
    }
  };

  const handleWishlistToggle = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsWishing(true);

    try {
      const nextState = toggleWishlist(product);
      addToast(nextState.saved ? `${product.name} added to wishlist` : `${product.name} removed from wishlist`, "success");
    } finally {
      setIsWishing(false);
    }
  };

  const handleOpenProduct = () => {
    navigate(`/product/${product.id}`);
  };

  const isOutOfStock = product.stock < 1;
  const rating = product.rating || 4.5;
  const reviewCount = product.reviews || 0;
  const imageUrl = product.image || product.imageUrl || getProductImageUrl(product) || "https://via.placeholder.com/300";

  return (
    <div
      className="card group overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-2xl transition-all duration-200"
      onClick={handleOpenProduct}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleOpenProduct();
        }
      }}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-100 h-48 md:h-56 block">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(event) => {
            event.currentTarget.src = "https://via.placeholder.com/300";
          }}
        />
        
        {/* Stock Badge */}
        {isOutOfStock ? (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1">
            <AlertCircle size={14} /> Out of Stock
          </div>
        ) : (
          <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-lg text-xs font-semibold">
            In Stock
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute top-2 left-2 bg-primary text-dark px-2 py-1 rounded text-xs font-semibold">
          {getCategoryLabel(product.category)}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Title */}
        <button type="button" onClick={handleOpenProduct} className="text-left text-sm font-semibold text-dark hover:text-primary transition line-clamp-2 mb-2">
          {product.name}
        </button>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={i < Math.floor(rating) ? "fill-primary text-primary" : "text-gray-300"}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600">({reviewCount})</span>
        </div>

        {/* Description */}
        <p className="text-xs text-gray-600 line-clamp-2 mb-3 flex-grow">
          {product.description}
        </p>

        {/* Price */}
        <div className="mb-3">
          <p className="text-2xl font-bold text-dark">
            ${Number(product.price).toFixed(2)}
          </p>
          <p className="text-xs text-gray-500">Prime eligible</p>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={isOutOfStock || isAdding}
          className={`w-full py-2 px-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition ${
            isOutOfStock
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "btn-primary hover:shadow-lg"
          }`}
        >
          <ShoppingCart size={16} />
          {isAdding ? "Adding..." : "Add to Cart"}
        </button>

        <button
          type="button"
          onClick={handleWishlistToggle}
          disabled={isWishing}
          className="mt-3 w-full py-2 px-3 rounded-lg font-semibold flex items-center justify-center gap-2 border border-gray-300 text-dark hover:border-primary hover:text-primary transition"
        >
          <Heart size={16} className={wishlisted ? "fill-current text-primary" : ""} />
          {wishlisted ? "Remove from Wishlist" : "Wishlist"}
        </button>
      </div>
    </div>
  );
}
