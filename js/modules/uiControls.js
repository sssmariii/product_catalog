export function initControls(handlers) {
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      if (handlers.onSort) handlers.onSort(e.target.value);
    });
  }

  const categoriesContainer = document.getElementById('categories-filter');
  if (categoriesContainer) {
    categoriesContainer.addEventListener('click', (e) => {
      const chip = e.target.closest('.filter-chip');
      if (chip && handlers.onCategoryChange) {
        const category = chip.getAttribute('data-category');
        if (category) handlers.onCategoryChange(category);
      }
    });
  }

  const searchInput = document.getElementById('search-input');
  if (searchInput && handlers.onSearch) {
    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        handlers.onSearch(e.target.value);
      }, 300);
    });
  }

  const resetBtn = document.getElementById('reset-filters');
  if (resetBtn && handlers.onReset) {
    resetBtn.addEventListener('click', () => handlers.onReset());
  }

  const gridBtn = document.getElementById('grid-view-btn');
  const listBtn = document.getElementById('list-view-btn');

  if (gridBtn && listBtn && handlers.onViewChange) {
    gridBtn.addEventListener('click', () => {
      gridBtn.classList.add('active');
      listBtn.classList.remove('active');
      handlers.onViewChange('grid');
    });

    listBtn.addEventListener('click', () => {
      listBtn.classList.add('active');
      gridBtn.classList.remove('active');
      handlers.onViewChange('list');
    });
  }
}

export function updateActiveCategory(category) {
  const chips = document.querySelectorAll('.filter-chip');
  chips.forEach((chip) => {
    if (chip.getAttribute('data-category') === category) {
      chip.classList.add('active');
    } else {
      chip.classList.remove('active');
    }
  });
}
