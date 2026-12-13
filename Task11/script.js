const products = [
  { id: 1, name: "Wireless Headphones", price: 1499, icon: "🎧" },
  { id: 2, name: "Smart Watch", price: 2499, icon: "⌚" },
  { id: 3, name: "Mechanical Keyboard", price: 1999, icon: "⌨️" },
  { id: 4, name: "Laptop Stand", price: 799, icon: "💻" },
  { id: 5, name: "USB-C Hub", price: 999, icon: "🔌" },
  { id: 6, name: "Wireless Mouse", price: 599, icon: "🖱️" }
];
const productListEl = document.getElementById("product-list");
const cartListEl = document.getElementById("cart-list");
const emptyMsgEl = document.getElementById("empty-msg");
const totalPriceEl = document.getElementById("total-price");
const cartCountEl = document.getElementById("cart-count");
const clearBtn = document.getElementById("clear-btn");
let cart = JSON.parse(localStorage.getItem("shopping_cart")) || [];
function saveCart() {
  localStorage.setItem("shopping_cart", JSON.stringify(cart));
}
function renderProducts() {
  productListEl.innerHTML = "";
  for (let i = 0; i < products.length; i++) {
    const item = products[i];
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-icon">${item.icon}</div>
      <h3>${item.name}</h3>
      <p class="product-price">₹${item.price.toFixed(2)}</p>
      <button class="add-btn" onclick="addToCart(${item.id})">Add to Cart</button>`;
    productListEl.appendChild(card);
  }
}
function addToCart(productId) {
  let existing = null;
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === productId) {
      existing = cart[i];
      break;
    }
  }
  if (existing) {
    existing.qty = existing.qty + 1;
  }
  else {
    for (let i = 0; i < products.length; i++) {
      if (products[i].id === productId) {
        cart.push({
          id: products[i].id,
          name: products[i].name,
          price: products[i].price,
          qty: 1
        });
        break;
      }
    }
  }
  saveCart();
  renderCart();
}
function changeQty(productId, delta) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === productId) {
      cart[i].qty = cart[i].qty + delta;
      if (cart[i].qty <= 0) {
        cart.splice(i, 1);
      }
      break;
    }
  }
  saveCart();
  renderCart();
}
function removeItem(productId) {
  cart = cart.filter(function (item) {
    return item.id !== productId;
  });
  saveCart();
  renderCart();
}
function renderCart() {
  cartListEl.innerHTML = "";
  if (cart.length === 0) {
    emptyMsgEl.style.display = "block";
  }
  else {
    emptyMsgEl.style.display = "none";
  }
  let total = 0;
  let totalItems = 0;
  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    const subtotal = item.price * item.qty;
    total = total + subtotal;
    totalItems = totalItems + item.qty;
    const li = document.createElement("li");
    li.className = "cart-item";
    li.innerHTML = `
      <div class="item-info">
        <h4>${item.name}</h4>
        <span>₹${item.price.toFixed(2)} × ${item.qty} = ₹${subtotal.toFixed(2)}</span>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
        <strong>${item.qty}</strong>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
      </div>`;
    cartListEl.appendChild(li);
  }
  totalPriceEl.textContent = "₹" + total.toFixed(2);
  cartCountEl.textContent = totalItems;
}
clearBtn.addEventListener("click", function () {
  cart = [];
  saveCart();
  renderCart();
});
renderProducts();
renderCart();
