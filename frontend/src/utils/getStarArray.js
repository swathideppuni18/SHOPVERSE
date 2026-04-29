export const getStarArray = (rating) => {
  return Array.from({ length: 5 }, (_, i) => i < Math.floor(rating));
};
