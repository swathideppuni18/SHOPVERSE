import api from "./client";

// AI Sentiment Analysis
export const analyzeSentiment = async (text) => {
  try {
    const { data } = await api.post("/ai/sentiment/analyze", { text });
    return data;
  } catch (error) {
    console.error("Sentiment analysis error:", error);
    throw error;
  }
};

// AI Fuzzy Search
export const fuzzySearch = async (query, limit = 10) => {
  try {
    const { data } = await api.get("/ai/search/fuzzy", {
      params: { q: query, limit },
    });
    return data;
  } catch (error) {
    console.error("Fuzzy search error:", error);
    throw error;
  }
};

// AI Autocomplete
export const getAutocompleteSuggestions = async (query, limit = 8) => {
  try {
    const { data } = await api.get("/ai/search/autocomplete", {
      params: { q: query, limit },
    });
    return data;
  } catch (error) {
    console.error("Autocomplete error:", error);
    throw error;
  }
};

// AI Product Recommendations
export const getProductRecommendations = async (productId, limit = 4) => {
  try {
    const { data } = await api.get(`/ai/recommend/${productId}`, {
      params: { limit },
    });
    return data;
  } catch (error) {
    console.error("Recommendations error:", error);
    throw error;
  }
};

// AI Personalized Recommendations
export const getPersonalizedRecommendations = async (limit = 6) => {
  try {
    const { data } = await api.get("/ai/recommend/personalized", {
      params: { limit },
    });
    return data;
  } catch (error) {
    console.error("Personalized recommendations error:", error);
    throw error;
  }
};

// AI Category Recommendations
export const getCategoryRecommendations = async (category, limit = 4) => {
  try {
    const { data } = await api.get(`/ai/recommend/category/${category}`, {
      params: { limit },
    });
    return data;
  } catch (error) {
    console.error("Category recommendations error:", error);
    throw error;
  }
};
