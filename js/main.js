import { fetchProducts } from './modules/api.js';
import {
  sortProducts,
  filterByCategory,
  filterBySearch,
  getUniqueCategories,
} from './modules/dataProcessor.js';
import { setProducts, updateCurrentProducts } from './modules/appState.js';
import { initWelcomeScreen } from './modules/welcome.js';
import {
  renderProducts,
  updateStatistics,
  renderCategories,
} from './modules/uiRenderer.js';
import { initControls, updateActiveCategory } from './modules/uiControls.js';

let currentView = 'grid';
let currentSort = 'default';
let currentCategory = 'all';
let currentSearchTerm = '';
let allProducts = [];

async function initCatalog() {
  showLoading(true);

  try {
    allProducts = await fetchProducts();
    setProducts(allProducts);
    updateCurrentProducts(allProducts);

    const categories = getUniqueCategories(allProducts);
    renderCategories(categories);

    applyFiltersAndSort();

    initControls({
      onSort: handleSort,
      onCategoryChange: handleCategoryChange,
      onSearch: handleSearch,
      onReset: handleReset,
      onViewChange: handleViewChange,
    });
  } catch (error) {
    showError('Не удалось загрузить товары');
  }

  showLoading(false);
}

function applyFiltersAndSort() {
  let filtered = [...allProducts];

  if (currentCategory !== 'all') {
    filtered = filterByCategory(filtered, currentCategory);
  }

  if (currentSearchTerm) {
    filtered = filterBySearch(filtered, currentSearchTerm);
  }

  if (currentSort !== 'default') {
    filtered = sortProducts(filtered, currentSort);
  }

  renderProducts(filtered, currentView);
  updateStatistics(filtered);
}

function handleSort(sortType) {
  currentSort = sortType;
  applyFiltersAndSort();
}

function handleCategoryChange(category) {
  currentCategory = category;
  updateActiveCategory(category);
  applyFiltersAndSort();
}

function handleSearch(searchTerm) {
  currentSearchTerm = searchTerm;
  applyFiltersAndSort();
}

function handleReset() {
  currentSort = 'default';
  currentCategory = 'all';
  currentSearchTerm = '';

  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) sortSelect.value = 'default';

  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';

  updateActiveCategory('all');
  applyFiltersAndSort();
}

function handleViewChange(view) {
  currentView = view;
  applyFiltersAndSort();
}

function showLoading(show) {
  const indicator = document.getElementById('loading-indicator');
  if (indicator) {
    indicator.style.display = show ? 'flex' : 'none';
  }
}

function showError(message) {
  const container = document.getElementById('products-container');
  if (container) {
    container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-exclamation-triangle"></i>
                <p>${message}</p>
            </div>
        `;
  }
}

initWelcomeScreen((userName) => {
  const greetingSpan = document.getElementById('greeting-text');
  if (greetingSpan) {
    greetingSpan.textContent = `Привет, ${userName}!`;
  }

  document.getElementById('welcome-screen').style.display = 'none';
  document.getElementById('catalog-screen').style.display = 'block';

  initCatalog();
});
