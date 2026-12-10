const amountInput = document.getElementById("actual");
const fromSelect = document.getElementById("from-currency");
const toSelect = document.getElementById("to-currency");
const swapBtn = document.getElementById("swap-btn");
const resultBox = document.getElementById("result");

const usdValue = {USD: 1,EUR: 1.08,GBP: 1.27,INR: 0.012,SAR: 0.2666,AED: 0.2723};
function convert() {
  const amount = Number(amountInput.value);
  const from = fromSelect.value;
  const to = toSelect.value;
  if (amountInput.value === "" || Number.isNaN(amount) || amount < 0) {
    resultBox.innerText = "Enter a valid amount";
    return;
  }
  const inUsd = amount * usdValue[from];
  const converted = inUsd / usdValue[to];
  const decimals = to === "KWD" ? 3 : 2;
  resultBox.innerText = `${amount} ${from} = ${converted.toFixed(decimals)} ${to}`;
}
amountInput.addEventListener("input", convert);
fromSelect.addEventListener("change", convert);
toSelect.addEventListener("change", convert);
swapBtn.addEventListener("click", () => {
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
  convert();
});
convert();
