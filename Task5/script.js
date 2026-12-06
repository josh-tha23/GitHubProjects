window.addEventListener('DOMContentLoaded', () => {
  const savedHTML = localStorage.getItem('testimonials');
  if (savedHTML) {
    document.getElementById('testimonials-grid').innerHTML = savedHTML;
  }
});

function addTestimonial(event) {
  event.preventDefault();

  const name = document.getElementById('reviewer-name').value.trim();
  const role = document.getElementById('reviewer-role').value.trim();
  const rating = document.getElementById('reviewer-rating').value;
  const text = document.getElementById('reviewer-text').value.trim();

  const initials = name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);

  const colors = ['#2563eb', '#16a34a', '#9333ea', '#ea580c', '#0891b2'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  const card = document.createElement('div');
  card.className = 'testimonial-card';
  card.innerHTML = `
    <div class="quote-icon">“</div>
    <div class="stars">${rating}</div>
    <p class="feedback">"${text}"</p>
    <div class="author">
      <div class="avatar" style="background-color: ${randomColor};">${initials}</div>
      <div class="author-info">
        <h4>${name}</h4>
        <span>${role}</span>
      </div>
    </div>
  `;
  const testimonialsGrid = document.getElementById('testimonials-grid');
  testimonialsGrid.appendChild(card);
  document.getElementById('review-form').reset();
  localStorage.setItem('testimonials', testimonialsGrid.innerHTML);
}
