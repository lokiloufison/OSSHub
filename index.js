// Animate cards on load
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.hub-card').forEach((card, idx) => {
    card.style.opacity = 0;
    setTimeout(() => {
      card.style.transition = 'opacity 0.6s cubic-bezier(.6,.1,.2,1)';
      card.style.opacity = 1;
    }, 200 + idx * 160);
  });

  // Modal logic
  const modalOverlay = document.getElementById('modal-overlay');
  const suggestionsBtn = document.getElementById('suggestions-btn');
  const closeModalBtn = document.getElementById('close-modal');

  function openModal() {
    modalOverlay.classList.add('active');
    modalOverlay.setAttribute('aria-hidden', 'false');
    closeModalBtn.focus();
  }
  function closeModal() {
    modalOverlay.classList.remove('active');
    modalOverlay.setAttribute('aria-hidden', 'true');
    suggestionsBtn.focus();
  }

  suggestionsBtn.addEventListener('click', openModal);
  closeModalBtn.addEventListener('click', closeModal);

  // Close modal on overlay click (not modal content)
  modalOverlay.addEventListener('mousedown', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Esc key to close modal
  document.addEventListener('keydown', (e) => {
    if (modalOverlay.classList.contains('active') && e.key === "Escape") {
      closeModal();
    }
  });

  // Dropdown logic for Reddit
  const redditDropdownBtn = document.getElementById('reddit-dropdown-btn');
  const redditDropdown = redditDropdownBtn ? redditDropdownBtn.parentElement : null;
  if (redditDropdownBtn && redditDropdown) {
    redditDropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      redditDropdown.classList.toggle('open');
    });

    // Close dropdown if clicked outside
    document.addEventListener('mousedown', (e) => {
      if (!redditDropdown.contains(e.target)) {
        redditDropdown.classList.remove('open');
      }
    });
  }
});