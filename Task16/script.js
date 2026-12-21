const defaultDetails = {
  name: "Spice & Grill Restaurant",
  address: "Salem Main Road, Chennai",
  phone: "+91 22003 11005",
  hours: "11:00 AM – 11:30 PM",
  taxRate: 5
};
const defaultMenu = [
  { id: 1, name: "Chicken Tikka Starter", category: "Starters", price: 1.750 },
  { id: 2, name: "Paneer Crispy Bites", category: "Starters", price: 1.450 },
  { id: 3, name: "Hyderabadi Chicken Biryani", category: "Main Course", price: 2.500 },
  { id: 4, name: "Butter Naan & Paneer Curry", category: "Main Course", price: 2.250 },
  { id: 5, name: "Fresh Mint Lemonade", category: "Beverages", price: 0.750 },
  { id: 6, name: "Gulab Jamun (2 pcs)", category: "Desserts", price: 0.900 }
];
let restaurant = JSON.parse(localStorage.getItem("rms_details")) || defaultDetails;
let menu = JSON.parse(localStorage.getItem("rms_menu")) || defaultMenu;
let bills = JSON.parse(localStorage.getItem("rms_bills")) || [];
let currentOrder = [];
let editingMenuId = null;
function formatPrice(val) {
  return Number(val).toFixed(3) + " INR";
}
function saveAll() {
  localStorage.setItem("rms_details", JSON.stringify(restaurant));
  localStorage.setItem("rms_menu", JSON.stringify(menu));
  localStorage.setItem("rms_bills", JSON.stringify(bills));
}
const tabBtns = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");
tabBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    tabBtns.forEach((b) => b.classList.remove("active"));
    tabPanels.forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.getAttribute("data-tab")).classList.add("active");
  });
});
function renderRestaurantDetails() {
  document.getElementById("nav-rest-name").textContent = "🍽️ " + restaurant.name;
  document.getElementById("nav-rest-meta").textContent =restaurant.address+ "•"+restaurant.phone+" •Open: "+restaurant.hours;
  document.getElementById("tax-rate-label").textContent = restaurant.taxRate;
  document.getElementById("rest-name").value = restaurant.name;
  document.getElementById("rest-address").value = restaurant.address;
  document.getElementById("rest-phone").value = restaurant.phone;
  document.getElementById("rest-hours").value = restaurant.hours;
  document.getElementById("rest-tax").value = restaurant.taxRate;
}
document.getElementById("details-form").addEventListener("submit", function (e) {
  e.preventDefault();
  restaurant = {
    name: document.getElementById("rest-name").value.trim(),
    address: document.getElementById("rest-address").value.trim(),
    phone: document.getElementById("rest-phone").value.trim(),
    hours: document.getElementById("rest-hours").value.trim(),
    taxRate: Number(document.getElementById("rest-tax").value)
  };
  saveAll();
  renderRestaurantDetails();
  renderOrderSummary();
  const msg = document.getElementById("details-saved-msg");
  msg.textContent = "Restaurant details updated!";
  setTimeout(() => (msg.textContent = ""), 3000);
});
const menuForm = document.getElementById("menu-form");
const menuFormTitle = document.getElementById("menu-form-title");
const menuSubmitBtn = document.getElementById("menu-submit-btn");
const menuCancelBtn = document.getElementById("menu-cancel-btn");
function resetMenuForm() {
  editingMenuId = null;
  menuForm.reset();
  menuFormTitle.textContent = "Add Menu Item";
  menuSubmitBtn.textContent = "Add Item";
  menuCancelBtn.classList.add("hidden");
}
function renderAdminMenu() {
  const tbody = document.getElementById("admin-menu-tbody");
  tbody.innerHTML = "";
  for (let i = 0; i < menu.length; i++) {
    const item = menu[i];
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${item.name}</strong></td>
      <td>${item.category}</td>
      <td>${formatPrice(item.price)}</td>
      <td>
        <button type="button" class="edit-btn">Edit</button>
        <button type="button" class="del-btn">Delete</button>
      </td>`;

    tr.querySelector(".edit-btn").addEventListener("click", function () {
      editingMenuId = item.id;
      document.getElementById("item-name").value = item.name;
      document.getElementById("item-category").value = item.category;
      document.getElementById("item-price").value = item.price;
      menuFormTitle.textContent = "Update Menu Item";
      menuSubmitBtn.textContent = "Save Changes";
      menuCancelBtn.classList.remove("hidden");
    });
    tr.querySelector(".del-btn").addEventListener("click", function () {
      menu = menu.filter((m) => m.id !== item.id);
      if (editingMenuId === item.id) resetMenuForm();
      saveAll();
      renderAdminMenu();
      renderOrderMenu();
    });
    tbody.appendChild(tr);
  }
}
menuForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("item-name").value.trim();
  const category = document.getElementById("item-category").value;
  const price = Number(document.getElementById("item-price").value);
  if (name === "" || price <= 0) return;
  if (editingMenuId === null) {
    menu.push({ id: Date.now(), name, category, price });
  }else {
    for (let i = 0; i < menu.length; i++) {
      if (menu[i].id === editingMenuId) {
        menu[i].name = name;
        menu[i].category = category;
        menu[i].price = price;
        break;
      }
    }
  }
  saveAll();
  resetMenuForm();
  renderAdminMenu();
  renderOrderMenu();
});
menuCancelBtn.addEventListener("click", resetMenuForm);
function renderOrderMenu() {
  const grid = document.getElementById("order-menu-grid");
  const filter = document.getElementById("order-cat-filter").value;
  grid.innerHTML = "";
  for (let i = 0; i < menu.length; i++) {
    const item = menu[i];
    if (filter !== "All" && item.category !== filter) continue;
    const card = document.createElement("div");
    card.className = "pick-card";
    card.innerHTML = `
      <div>
        <span class="pick-badge">${item.category}</span>
        <h3>${item.name}</h3>
        <p class="pick-price">${formatPrice(item.price)}</p>
      </div>
      <button type="button" class="add-order-btn">+ Add to Order</button>`;
    card.querySelector(".add-order-btn").addEventListener("click", function () {
      addToOrder(item);
    });
    grid.appendChild(card);
  }
}
function addToOrder(menuItem) {
  let existing = currentOrder.find((o) => o.id === menuItem.id);
  if (existing) {
    existing.qty += 1;
  }else {
    currentOrder.push({ id: menuItem.id, name: menuItem.name, price: menuItem.price, qty: 1 });
  }
  renderOrderSummary();
}
function changeOrderQty(id, delta) {
  for (let i = 0; i < currentOrder.length; i++) {
    if (currentOrder[i].id === id) {
      currentOrder[i].qty += delta;
      if (currentOrder[i].qty <= 0) {
        currentOrder.splice(i, 1);
      }
      break;
    }
  }
  renderOrderSummary();
}
function renderOrderSummary() {
  const list = document.getElementById("order-items-list");
  const emptyMsg = document.getElementById("empty-order-msg");
  list.innerHTML = "";
  emptyMsg.style.display = currentOrder.length === 0 ? "block" : "none";
  let subtotal = 0;
  for (let i = 0; i < currentOrder.length; i++) {
    const item = currentOrder[i];
    const lineTotal = item.price * item.qty;
    subtotal += lineTotal;
    const li = document.createElement("li");
    li.className = "order-row";
    li.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <div>${formatPrice(item.price)} × ${item.qty} = ${formatPrice(lineTotal)}</div>
      </div>
      <div class="qty-box">
        <button type="button" class="qty-btn minus">-</button>
        <strong>${item.qty}</strong>
        <button type="button" class="qty-btn plus">+</button>
      </div>`;
    li.querySelector(".minus").addEventListener("click", () => changeOrderQty(item.id, -1));
    li.querySelector(".plus").addEventListener("click", () => changeOrderQty(item.id, 1));
    list.appendChild(li);
  }
  const tax = subtotal * (restaurant.taxRate / 100);
  const grandTotal = subtotal + tax;
  document.getElementById("subtotal-amt").textContent = formatPrice(subtotal);
  document.getElementById("tax-amt").textContent = formatPrice(tax);
  document.getElementById("grand-total-amt").textContent = formatPrice(grandTotal);
}
document.getElementById("order-cat-filter").addEventListener("change", renderOrderMenu);
document.getElementById("clear-order-btn").addEventListener("click", function () {
  currentOrder = [];
  document.getElementById("cust-name").value = "";
  document.getElementById("table-no").value = "";
  renderOrderSummary();
});
document.getElementById("generate-bill-btn").addEventListener("click", function () {
  if (currentOrder.length === 0) {
    alert("Please add at least one menu item to the order.");
    return;
  }
  const customer = document.getElementById("cust-name").value.trim() || "Walk-in Guest";
  const table = document.getElementById("table-no").value.trim() || "Takeaway";
  let subtotal = 0;
  currentOrder.forEach((item) => (subtotal += item.price * item.qty));
  const tax = subtotal * (restaurant.taxRate / 100);
  const total = subtotal + tax;
  const billRecord = {
    billNo: "INV-" + String(bills.length + 101),
    customer,
    table,
    items: JSON.parse(JSON.stringify(currentOrder)),
    subtotal,
    tax,
    total,
    date: new Date().toLocaleString()
  };
  bills.unshift(billRecord);
  saveAll();
  renderBillsHistory();
  showReceipt(billRecord);
  currentOrder = [];
  document.getElementById("cust-name").value = "";
  document.getElementById("table-no").value = "";
  renderOrderSummary();
});
function showReceipt(bill) {
  let itemsHtml = "";
  bill.items.forEach(function (it) {
    itemsHtml += `<div class="receipt-line"><span>${it.name} x${it.qty}</span><span>${formatPrice(it.price * it.qty)}</span></div>`;
  });
  document.getElementById("receipt-content").innerHTML = `
    <div class="receipt-header">
      <h3>${restaurant.name}</h3>
      <p>${restaurant.address}</p>
      <p>Tel: ${restaurant.phone}</p>
      <p>${bill.billNo} • ${bill.date}</p>
      <p>Customer: ${bill.customer} (${bill.table})</p>
    </div>
    ${itemsHtml}
    <div class="receipt-total">
      <div class="receipt-line"><span>Subtotal:</span><span>${formatPrice(bill.subtotal)}</span></div>
      <div class="receipt-line"><span>Tax (${restaurant.taxRate}%):</span><span>${formatPrice(bill.tax)}</span></div>
      <div class="receipt-line"><span>GRAND TOTAL:</span><span>${formatPrice(bill.total)}</span></div>
    </div>`;
  document.getElementById("receipt-modal").classList.remove("hidden");
}
document.getElementById("close-receipt-btn").addEventListener("click", function () {
  document.getElementById("receipt-modal").classList.add("hidden");
});
function renderBillsHistory() {
  const tbody = document.getElementById("bills-tbody");
  const emptyMsg = document.getElementById("empty-bills-msg");
  tbody.innerHTML = "";
  emptyMsg.style.display = bills.length === 0 ? "block" : "none";
  for (let i = 0; i < bills.length; i++) {
    const b = bills[i];
    const itemCount = b.items.reduce((sum, it) => sum + it.qty, 0);
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${b.billNo}</strong></td>
      <td>${b.customer}</td>
      <td>${b.table}</td>
      <td>${itemCount} items</td>
      <td><strong>${formatPrice(b.total)}</strong></td>
      <td>
        <button type="button" class="view-btn">Receipt</button>
        <button type="button" class="del-btn">Delete</button>
      </td> `;
    tr.querySelector(".view-btn").addEventListener("click", () => showReceipt(b));
    tr.querySelector(".del-btn").addEventListener("click", function () {
      bills.splice(i, 1);
      saveAll();
      renderBillsHistory();
    });
    tbody.appendChild(tr);
  }
}
renderRestaurantDetails();
renderAdminMenu();
renderOrderMenu();
renderOrderSummary();
renderBillsHistory();
