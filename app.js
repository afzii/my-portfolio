// Interactions for demo purposes
(function () {
  const expandButtons = Array.from(document.querySelectorAll('[data-expand]'));
  const detail = document.getElementById('driver-detail');
  const refresh = document.getElementById('refresh-btn');

  expandButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      detail.classList.remove('hidden');
      detail.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  refresh?.addEventListener('click', () => {
    refresh.disabled = true;
    refresh.textContent = 'Refreshing…';
    setTimeout(() => {
      refresh.disabled = false;
      refresh.textContent = '⟳ Refresh Data';
    }, 900);
  });
})();
