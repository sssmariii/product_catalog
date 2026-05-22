// Модуль хранения состояния приложения
// Содержит исходные и текущие товары

let originalProducts = [];
let currentProducts = [];

export function setProducts(products) {
  originalProducts = [...products];
  currentProducts = [...products];
}

export function getCurrentProducts() {
  return [...currentProducts];
}

export function updateCurrentProducts(products) {
  currentProducts = [...products];
}

export function resetToOriginal() {
  currentProducts = [...originalProducts];
}

export function hasData() {
  return originalProducts.length > 0;
}
