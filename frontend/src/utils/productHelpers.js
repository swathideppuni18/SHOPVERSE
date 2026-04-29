const CATEGORY_ALIASES = {
  electronics: ["electronics"],
  clothing: ["clothing", "fashion"],
  "home-garden": ["home", "garden", "kitchen", "homegarden", "homeandgarden"],
  accessories: ["accessories", "lifestyle", "beauty", "fitness", "office", "stationery", "gaming", "photography", "pets"],
};

const CATEGORY_FALLBACK_IMAGES = {
  electronics: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
  clothing: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80",
  "home-garden": "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1200&q=80",
  accessories: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80",
};

export function normalizeText(value) {
  if (!value) {
    return "";
  }

  return String(value).toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function matchesCategory(productCategory, selectedCategory) {
  if (!selectedCategory) {
    return true;
  }

  const normalizedProductCategory = normalizeText(productCategory);
  const acceptedCategories = CATEGORY_ALIASES[selectedCategory] || [selectedCategory];

  return acceptedCategories.some((category) => {
    const normalizedSelectedCategory = normalizeText(category);
    return (
      normalizedProductCategory === normalizedSelectedCategory ||
      normalizedProductCategory.includes(normalizedSelectedCategory)
    );
  });
}

export function getProductImageUrl(product) {
  const imageUrl = product?.imageUrl || product?.image || product?.thumbnail || "";

  const isValidExternalImage =
    imageUrl && String(imageUrl).trim() && !imageUrl.includes("via.placeholder.com");

  if (isValidExternalImage) {
    // Local paths (served from public/) should remain as-is
    if (imageUrl.startsWith("/")) {
      return imageUrl;
    }

    // Direct external image URLs are more reliable than proxying
    if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
      return imageUrl;
    }

    return imageUrl;
  }

  // Category fallback (proxy external fallback images as well)
  if (product?.category) {
    const categoryKey = normalizeText(product.category);
    let fallback = null;
    if (CATEGORY_FALLBACK_IMAGES[categoryKey]) {
      fallback = CATEGORY_FALLBACK_IMAGES[categoryKey];
    } else if (categoryKey.includes("electronics")) {
      fallback = CATEGORY_FALLBACK_IMAGES.electronics;
    } else if (categoryKey.includes("fashion") || categoryKey.includes("clothing")) {
      fallback = CATEGORY_FALLBACK_IMAGES.clothing;
    } else if (categoryKey.includes("home") || categoryKey.includes("kitchen") || categoryKey.includes("garden")) {
      fallback = CATEGORY_FALLBACK_IMAGES["home-garden"];
    }

    if (fallback) {
      return fallback;
    }
  }

  return "https://via.placeholder.com/300";
}

export function getCategoryLabel(category) {
  if (!category) {
    return "Uncategorized";
  }

  return String(category)
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
