const form = document.getElementById("form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeSelect = document.getElementById("type");
const list = document.getElementById("list");
const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");

let entries = JSON.parse(localStorage.getItem("expenses_simple")) || [];

function updatePage() {
  list.innerHTML = "";
  let income = 0;
  let expense = 0;

  for (let i = 0; i < entries.length; i++) {
    const item = entries[i];

    if (item.type === "income") {
      income = income + item.amount;
    } else {
      expense = expense + item.amount;
    }
    const li = document.createElement("li");
    li.className = item.type;

    const text = document.createElement("span");
    text.textContent = item.title + " - ₹" + item.amount.toFixed(2);

    const del = document.createElement("button");
    del.type = "button";
    del.textContent = "X";
    del.addEventListener("click", function () {
      entries.splice(i, 1);
      localStorage.setItem("expenses_simple", JSON.stringify(entries));
      updatePage();
    });
    li.append(text, del);
    list.appendChild(li);
  }
  incomeEl.textContent = "₹" + income.toFixed(2);
  expenseEl.textContent = "₹" + expense.toFixed(2);
  balanceEl.textContent = "₹" + (income - expense).toFixed(2);
}
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const type = typeSelect.value;

  if (title === "" || amount <= 0) {
    return;
  }
  entries.push({ title: title, amount: amount, type: type });
  localStorage.setItem("expenses_simple", JSON.stringify(entries));
  updatePage();
  form.reset();
});

updatePage();
