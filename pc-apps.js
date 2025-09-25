// Animate app cards on load
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.app-card').forEach((card, idx) => {
    card.style.opacity = 0;
    setTimeout(() => {
      card.style.transition = 'opacity 0.58s cubic-bezier(.6,.1,.2,1)';
      card.style.opacity = 1;
    }, 120 + idx * 120);
  });
});