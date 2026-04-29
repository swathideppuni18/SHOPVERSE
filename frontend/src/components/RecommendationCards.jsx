import { useEffect, useState } from "react";
import { getProductRecommendations, getPersonalizedRecommendations } from "../api/aiClient";
import ProductCard from "./ProductCard";
import "../styles/recommendations.css";

function RecommendationCards({ productId, personalized = false, category = null }) {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoading(true);
      setError(null);
      try {
        let data;
        if (personalized) {
          data = await getPersonalizedRecommendations(6);
        } else if (productId) {
          data = await getProductRecommendations(productId, 4);
        } else {
          return;
        }
        setRecommendations(data);
      } catch (err) {
        console.error("Error fetching recommendations:", err);
        setError("Failed to load recommendations");
        setRecommendations([]);
      } finally {
        setLoading(false);
      }
    };

    if (personalized || productId) {
      fetchRecommendations();
    }
  }, [productId, personalized]);

  if (loading) {
    return <div className="recommendations-loading">🤖 Generating recommendations...</div>;
  }

  if (error) {
    return <div className="recommendations-error">{error}</div>;
  }

  if (recommendations.length === 0) {
    return null;
  }

  const title = personalized
    ? "🎯 Recommended For You"
    : productId
    ? "👥 Customers Also Bought"
    : null;

  return (
    <div className="recommendations-section">
      {title && <h3 className="recommendations-title">{title}</h3>}
      <div className="recommendations-grid">
        {recommendations.map((rec) => (
          <div key={rec.productId} className="recommendation-card-wrapper">
            <ProductCard 
              product={{
                id: rec.productId,
                name: rec.productName,
                category: rec.category,
                price: rec.price,
                imageUrl: rec.imageUrl,
              }} 
            />
            <div className="recommendation-badge">
              <span className="badge-icon">✨</span>
              <span className="badge-text">{rec.reason}</span>
              <span className="badge-score">{Math.round(rec.relevanceScore * 100)}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecommendationCards;
