(() => {
  const heading = document.querySelector('.earth-why-heading');
  if (!heading || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      heading.classList.add('is-orbiting');
      observer.disconnect();
    }
  }, {threshold: .4});
  observer.observe(heading);
})();
