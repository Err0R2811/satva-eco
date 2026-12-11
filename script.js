const promoMessages = [...document.querySelectorAll('.promo-message')];
let promoIndex = 0;

if (promoMessages.length > 1) {
  setInterval(() => {
    promoMessages[promoIndex].classList.remove('is-active');
    promoIndex = (promoIndex + 1) % promoMessages.length;
    promoMessages[promoIndex].classList.add('is-active');
  }, 3200);
}

const heroTrack = document.querySelector('.hero-track');
const heroSlides = [...document.querySelectorAll('.hero-slide')];
const heroDots = document.querySelector('.hero-dots');
let heroIndex = 0;
let heroTimer;

function renderHero(index) {
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  heroTrack.style.transform = `translateX(-${heroIndex * 100}%)`;
  [...heroDots.children].forEach((dot, dotIndex) => {
    dot.classList.toggle('active', dotIndex === heroIndex);
    dot.setAttribute('aria-current', dotIndex === heroIndex ? 'true' : 'false');
  });
}

function startHeroAutoplay() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => renderHero(heroIndex + 1), 4600);
}

if (heroTrack && heroSlides.length) {
  heroSlides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Go to hero slide ${index + 1}`);
    dot.addEventListener('click', () => {
      renderHero(index);
      startHeroAutoplay();
    });
    heroDots.appendChild(dot);
  });

  document.querySelectorAll('[data-hero]').forEach((button) => {
    button.addEventListener('click', () => {
      renderHero(heroIndex + Number(button.dataset.hero));
      startHeroAutoplay();
    });
  });

  renderHero(0);
  startHeroAutoplay();
}

document.querySelectorAll('[data-scroll]').forEach((button) => {
  button.addEventListener('click', () => {
    const carousel = document.getElementById(button.dataset.scroll);
    if (!carousel) return;
    const firstCard = carousel.querySelector('.product-card, .review-card');
    const amount = firstCard ? firstCard.getBoundingClientRect().width + 20 : carousel.clientWidth * 0.8;
    carousel.scrollBy({ left: Number(button.dataset.direction) * amount, behavior: 'smooth' });
  });
});

const offerPopup = document.getElementById('offer-popup');
const offerClose = offerPopup?.querySelector('.herbal-popup-close');

function closeOfferPopup() {
  if (!offerPopup) return;
  offerPopup.hidden = true;
  document.body.style.overflow = '';
  try {
    localStorage.setItem('satva-offer-dismissed', 'true');
  } catch (error) {}
}

if (offerPopup) {
  let wasDismissed = false;
  try {
    wasDismissed = localStorage.getItem('satva-offer-dismissed') === 'true';
  } catch (error) {}

  if (!wasDismissed) {
    setTimeout(() => {
      offerPopup.hidden = false;
      document.body.style.overflow = 'hidden';
      offerClose?.focus();
    }, 650);
  }

  offerClose?.addEventListener('click', closeOfferPopup);
  offerPopup.addEventListener('click', (event) => {
    if (event.target === offerPopup) closeOfferPopup();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !offerPopup.hidden) closeOfferPopup();
  });
}

const goTop = document.querySelector('.go-top');
goTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const customerVideoSection = document.querySelector('.customer-video');
if (goTop && customerVideoSection) {
  const goTopObserver = new IntersectionObserver(([entry]) => {
    goTop.classList.toggle('is-visible', entry.isIntersecting);
  }, { rootMargin: '0px 0px -35% 0px' });
  goTopObserver.observe(customerVideoSection);
} else {
  goTop?.classList.add('is-visible');
}

const customerVideo = document.querySelector('.customer-video video');
customerVideo?.play?.().catch(() => {});
