document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll for nav links
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Start button click
  document.getElementById('start-btn').addEventListener('click', () => {
    alert("🚀 Let's start planning your study journey!");
  });

  // Rotate motivational quotes
  const quotes = [
    "📘 Every page you read is a step closer to success.",
    "⏱️ Consistency beats intensity.",
    "✅ Small wins build big results.",
    "🎓 Study smart, not just hard.",
    "💡 Your future self will thank you."
  ];
  let quoteIndex = 0;
  const quoteBox = document.querySelector('#motivation-message');
  setInterval(() => {
    quoteBox.textContent = quotes[quoteIndex];
    quoteIndex = (quoteIndex + 1) % quotes.length;
  }, 5000);

  // Break reminder after 25 minutes
  setTimeout(() => {
    alert("🔔 Time for a 5-minute break! Stretch, hydrate, and reset.");
  }, 25 * 60 * 1000);

  // Rotate testimonials
  const testimonials = document.querySelectorAll('.testimonials blockquote');
  let testimonialIndex = 0;
  testimonials.forEach((t, i) => t.style.display = i === 0 ? 'block' : 'none');
  setInterval(() => {
    testimonials[testimonialIndex].style.display = 'none';
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    testimonials[testimonialIndex].style.display = 'block';
  }, 7000);
});



