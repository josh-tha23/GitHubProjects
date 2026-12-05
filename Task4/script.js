function toggleBilling() {
  const isYearly = document.getElementById('billing-checkbox').checked;
  const priceElements = document.querySelectorAll('.price');

  priceElements.forEach(priceEl => {
    const amountEl = priceEl.querySelector('.amount');
    const newPrice = isYearly 
      ? priceEl.getAttribute('data-yearly') 
      : priceEl.getAttribute('data-monthly');
      
    amountEl.innerText = newPrice;
  });
}

function selectPlan(planName) {
  const isYearly = document.getElementById('billing-checkbox').checked;
  const billingType = isYearly ? 'Yearly' : 'Monthly';
  alert(`You selected the ${planName} Plan (${billingType} billing)!`);
}
