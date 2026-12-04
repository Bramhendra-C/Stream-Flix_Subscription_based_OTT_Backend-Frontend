// Small shared presentation behaviors for public pages.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(section => revealObserver.observe(section));

const tagline = document.getElementById('taglineReveal');
if (tagline && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const words = tagline.textContent.trim().split(/\s+/);
  tagline.innerHTML = words.map((word, index) => `<span class="tagline-word" style="transition-delay:${Math.min(index * 28, 280)}ms">${word}</span>`).join(' ');
  const wordObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-lit');
      wordObserver.unobserve(entry.target);
    });
  }, { threshold: 0.9, rootMargin: '0px 0px -18% 0px' });
  tagline.querySelectorAll('.tagline-word').forEach(word => wordObserver.observe(word));
}
