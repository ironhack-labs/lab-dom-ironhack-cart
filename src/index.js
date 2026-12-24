
// ITERATION 1

function updateSubtotal(product) {
  const price = Number(product.querySelector('.price span').textContent);
  const quantity = Number(product.querySelector('.quantity input').value);

  const subtotal = price * quantity;

  product.querySelector('.subtotal span').textContent = subtotal.toFixed(2);

  return subtotal;
}


// ITERATIONS 2 AND 3

function calculateAll() {
  const products = document.querySelectorAll('#cart tbody .product');

  let total = 0;

  products.forEach(function(product) {
    total += updateSubtotal(product);
  });

  document.querySelector('#total-value span').textContent = total.toFixed(2);
}


// ITERATION 4

function removeProduct(event) {
  const target = event.currentTarget;
  const product = target.parentNode.parentNode;
  const tbody = product.parentNode;

  tbody.removeChild(product);

  calculateAll();
}


// ITERATION 5

function createProduct() {
  const nameInput = document.querySelector('.create-product input[type="text"]');
  const priceInput = document.querySelector('.create-product input[type="number"]');

  const name = nameInput.value.trim();
  const price = Number(priceInput.value);

  if (name === '' || priceInput.value === '' || !Number.isFinite(price) || price < 0) {
    alert('Please enter a valid product name and price.');
    return;
  }

  const tbody = document.querySelector('#cart tbody');

  const newProduct = document.createElement('tr');
  newProduct.classList.add('product');

  newProduct.innerHTML = `
    <td class="name"><span>${name}</span></td>
    <td class="price">$<span>${price.toFixed(2)}</span></td>
    <td class="quantity">
      <input type="number" value="0" min="0" placeholder="Quantity">
    </td>
    <td class="subtotal">$<span>0.00</span></td>
    <td class="action">
      <button class="btn btn-remove">Remove</button>
    </td>
  `;

  tbody.appendChild(newProduct);

  newProduct.querySelector('.btn-remove').addEventListener('click', removeProduct);

  nameInput.value = '';
  priceInput.value = '0';

  calculateAll();
}


// EVENT LISTENERS

window.addEventListener('load', function() {
  const calculateButton = document.getElementById('calculate');
  calculateButton.addEventListener('click', calculateAll);

  const removeButtons = document.querySelectorAll('.btn-remove');

  removeButtons.forEach(function(button) {
    button.addEventListener('click', removeProduct);
  });

  const createButton = document.getElementById('create');
  createButton.addEventListener('click', createProduct);
});
