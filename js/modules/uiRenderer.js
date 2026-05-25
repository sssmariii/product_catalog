export function renderProducts(products, viewType = 'grid') {
  const container = document.getElementById('products-container');
  if (!container) return;

  if (!products || products.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-box-open"></i>
                <p>Товары не найдены</p>
                <p class="empty-hint">Попробуйте изменить параметры поиска</p>
            </div>
        `;
    container.className = `products-container ${viewType}-view`;
    return;
  }

  container.className = `products-container ${viewType}-view`;
  const cardsHTML = products
    .map((product) => createProductCard(product, viewType))
    .join('');
  container.innerHTML = cardsHTML;
}

function createProductCard(product, viewType) {
  const rating = product.rating?.rate || 0;
  const ratingCount = product.rating?.count || 0;
  const stars = createRatingStars(rating);
  const price = product.price.toFixed(2);

  let title = product.title;
  if (viewType === 'grid' && title.length > 50) {
    title = title.substring(0, 47) + '...';
  }

  if (viewType === 'list') {
    return `
            <div class="product-card">
                <img class="product-image" src="${product.image}" alt="${product.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/150?text=No+Image'">
                <div class="product-info">
                    <h3 class="product-title">${escapeHtml(title)}</h3>
                    <div class="product-price">${price} ₽</div>
                    <div class="product-rating">${stars} <span>(${ratingCount})</span></div>
                    <div class="product-category"><i class="fas fa-tag"></i> ${product.category}</div>
                </div>
            </div>
        `;
  }

  return `
        <div class="product-card">
            <img class="product-image" src="${product.image}" alt="${product.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/300?text=No+Image'">
            <div class="product-info">
                <h3 class="product-title">${escapeHtml(title)}</h3>
                <div class="product-price">${price} ₽</div>
                <div class="product-rating">${stars} <span>(${ratingCount})</span></div>
            </div>
        </div>
    `;
}

function createRatingStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  let stars = '';
  for (let i = 0; i < fullStars; i++) stars += '<i class="fas fa-star"></i>';
  if (hasHalfStar) stars += '<i class="fas fa-star-half-alt"></i>';
  for (let i = 0; i < emptyStars; i++) stars += '<i class="far fa-star"></i>';
  stars += `<span class="rating-value">${rating.toFixed(1)}</span>`;

  return stars;
}

export function updateStatistics(products) {
  const countSpan = document.getElementById('products-count');
  const avgSpan = document.getElementById('average-price');

  if (countSpan) countSpan.textContent = products.length;

  if (avgSpan && products.length > 0) {
    const total = products.reduce((sum, p) => sum + p.price, 0);
    const avg = (total / products.length).toFixed(2);
    avgSpan.textContent = `${avg} ₽`;
  } else if (avgSpan) {
    avgSpan.textContent = '0 ₽';
  }
}

export function renderCategories(categories) {
  const container = document.getElementById('categories-filter');
  if (!container) return;

  container.innerHTML =
    '<button data-category="all" class="filter-chip active">Все</button>';

  categories.forEach((category) => {
    const btn = document.createElement('button');
    btn.className = 'filter-chip';
    btn.setAttribute('data-category', category);
    btn.textContent = category;
    container.appendChild(btn);
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
