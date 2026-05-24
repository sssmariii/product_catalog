// Модуль обработки данных: сортировка, фильтрация, статистика

export function sortProducts(products, criteria) {
  const copy = [...products];
  switch (criteria) {
    case 'price_asc':
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);

    case 'price_desc':
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);

    case 'rating_desc':
    case 'rating-desc':
      return copy.sort((a, b) => b.rating.rate - a.rating.rate);

    case 'title_asc':
    case 'title-asc':
      return copy.sort((a, b) => a.title.localeCompare(b.title));

    case 'title_desc':
    case 'title-desc':
      return copy.sort((a, b) => b.title.localeCompare(a.title));
    default:
      return copy;
  }
}

export function filterByCategory(products, category) {
  if (category === 'all') return products;
  return products.filter((p) => p.category === category);
}

export function filterBySearch(products, searchText) {
  if (!searchText || searchText.trim() === '') return products;
  const query = searchText.toLowerCase().trim();
  return products.filter((p) => p.title.toLowerCase().includes(query));
}

export function getStats(products) {
  const totalCount = products.length;
  if (totalCount === 0) {
    return {
      totalCount: 0,
      averagePrice: 0,
      maxRating: 0,
      minPrice: 0,
      maxPrice: 0,
    };
  }
  const totalPrice = products.reduce((sum, p) => sum + p.price, 0);
  const averagePrice = Math.round((totalPrice / totalCount) * 100) / 100;
  const maxRating = Math.max(...products.map((p) => p.rating.rate));
  const minPrice = Math.min(...products.map((p) => p.price));
  const maxPrice = Math.max(...products.map((p) => p.price));
  return { totalCount, averagePrice, maxRating, minPrice, maxPrice };
}

export function getUniqueCategories(products) {
  const categories = products.map((p) => p.category);
  return ['all', ...new Set(categories)];
}
