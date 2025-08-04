const products = [
  { name: 'Smartphone', price: 4000, category: 'electronics' },
  { name: 'T-shirt', price: 800, category: 'clothing' },
  { name: 'Watch', price: 2500, category: 'accessories' },
  { name: 'Laptop', price: 9000, category: 'electronics' },
  { name: 'Jeans', price: 1200, category: 'clothing' }
];

const productContainer = document.getElementById("products");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");

function renderProducts(items) {
  productContainer.innerHTML = '';
  items.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `<h3>${p.name}</h3><p>₹${p.price}</p>`;
    productContainer.appendChild(div);
  });
}

function filterCategory(cat) {
  let filtered = products;
  if (cat !== 'all') {
    filtered = filtered.filter(p => p.category === cat);
  }
  filtered = filtered.filter(p => p.price <= priceRange.value);
  renderProducts(filtered);
}

function updatePrice(val) {
  priceValue.textContent = val;
  filterCategory(currentCategory);
}

let currentCategory = 'all';
priceRange.addEventListener('input', () => updatePrice(priceRange.value));

filterCategory('all');
