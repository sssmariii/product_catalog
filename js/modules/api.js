// Модуль загрузки данных с FakeStore API
// Использует fetch, обрабатывает ошибки сети

export async function fetchProducts() {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const products = await response.json();
    return products;
  } catch (error) {
    console.error('fetchProducts failed:', error);
    throw new Error('Не удалось загрузить товары. Проверьте интернет.');
  }
}
