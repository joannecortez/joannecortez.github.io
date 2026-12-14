document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const printButton = document.querySelector('#print-portfolio');
if (printButton) {
  printButton.addEventListener('click', () => window.print());
}

const postCarousel = document.querySelector('#run-post-carousel');
if (postCarousel) {
  const carouselWrapper = postCarousel.closest('.post-carousel');
  const carouselControls = Array.from(carouselWrapper.querySelectorAll('[data-carousel-direction]'));
  const firstSlide = postCarousel.querySelector('.post-slide');

  const updateCarouselControls = () => {
    const maxScroll = postCarousel.scrollWidth - postCarousel.clientWidth;
    carouselControls.forEach(button => {
      const direction = Number(button.dataset.carouselDirection);
      button.disabled = direction < 0
        ? postCarousel.scrollLeft <= 1
        : postCarousel.scrollLeft >= maxScroll - 1;
    });
  };

  carouselControls.forEach(button => {
    button.addEventListener('click', () => {
      const direction = Number(button.dataset.carouselDirection);
      const gap = parseFloat(getComputedStyle(postCarousel).columnGap) || 0;
      postCarousel.scrollBy({
        left: direction * (firstSlide.getBoundingClientRect().width + gap) * 2,
        behavior: 'smooth'
      });
    });
  });

  postCarousel.addEventListener('scroll', updateCarouselControls, { passive: true });
  window.addEventListener('resize', updateCarouselControls);
  updateCarouselControls();
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.08 });

document.querySelectorAll('.timeline-item, .project-card, .milestone, .section-heading').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(18px)';
  el.style.transition = 'opacity .7s ease, transform .7s ease';
  observer.observe(el);
});

const style = document.createElement('style');
style.textContent = '.visible{opacity:1!important;transform:translateY(0)!important}';
document.head.appendChild(style);
