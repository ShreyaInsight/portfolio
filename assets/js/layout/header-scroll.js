document.addEventListener('DOMContentLoaded', function () {
  const header = document.getElementById('main-header');
  if (!header) return;

  function syncHeaderState() {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }

  syncHeaderState();
  window.addEventListener('scroll', syncHeaderState);
});
