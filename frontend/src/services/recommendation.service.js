export const getRecommendations = (
  formData = {
    selectedPreferences: [],
    selectedFeatures: [],
    selectedRecommendationType: 'SingleProduct',
  },
  products = []
) => {
  if (!Array.isArray(products) || products.length === 0 || !formData) {
    return [];
  }

  const {
    selectedPreferences = [],
    selectedFeatures = [],
    selectedRecommendationType = 'SingleProduct',
  } = formData;

  const preferenceSet = new Set(selectedPreferences || []);
  const featureSet = new Set(selectedFeatures || []);

  if (preferenceSet.size === 0 && featureSet.size === 0) {
    return [];
  }

  const productScores = products.map((product, index) => {
    const preferences = Array.isArray(product.preferences)
      ? product.preferences
      : [];
    const features = Array.isArray(product.features) ? product.features : [];

    const preferenceMatches = preferences.reduce(
      (count, preference) =>
        preferenceSet.has(preference) ? count + 1 : count,
      0
    );

    const featureMatches = features.reduce(
      (count, feature) => (featureSet.has(feature) ? count + 1 : count),
      0
    );

    const score = preferenceMatches + featureMatches;

    return {
      product,
      score,
      index,
    };
  });

  const maxScore = productScores.reduce(
    (currentMax, { score }) => (score > currentMax ? score : currentMax),
    0
  );

  if (maxScore === 0) {
    return [];
  }

  if (selectedRecommendationType === 'MultipleProducts') {
    return productScores
      .filter(({ score }) => score > 0)
      .sort((a, b) => {
        if (b.score === a.score) {
          return a.index - b.index;
        }

        return b.score - a.score;
      })
      .map(({ product }) => product);
  }

  const bestProducts = productScores.filter(({ score }) => score === maxScore);

  const lastBestProduct = bestProducts[bestProducts.length - 1];

  return lastBestProduct ? [lastBestProduct.product] : [];
};

const recommendationService = { getRecommendations };

export default recommendationService;
