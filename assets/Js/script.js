let autoRotateEnabled = true;
let lastUserInteraction = 0;
let rotationInterval;

function activateRandomService() {
    if (!autoRotateEnabled) return;

    if (Date.now() - lastUserInteraction < 30000) {
        return;
    }
    
    const allServices = document.querySelectorAll('.services');

    if (allServices.length === 0) {
        return;
    }
    
    const activeServices = document.querySelectorAll('.services.active');

    activeServices.forEach(service => {
        const hideInfo = service.querySelector('.hide-info');
        service.classList.remove('active');
        if (hideInfo) {
            hideInfo.classList.remove('active');
        }
    });

    const randomIndex = Math.floor(Math.random() * allServices.length);
    const randomService = allServices[randomIndex];
    const randomHideInfo = randomService.querySelector('.hide-info');

    randomService.classList.add('active');
    if (randomHideInfo) {
        randomHideInfo.classList.add('active');
    }
}

function startAutoRotation() {
    const allServices = document.querySelectorAll('.services');

    if (allServices.length === 0) {
        console.log('Блоки услуг не найдены, автопереключение отключено');
        return;
    }

    const firstService = allServices[0];
    const firstHideInfo = firstService.querySelector('.hide-info');
    
    if (firstService && !document.querySelector('.services.active')) {
        firstService.classList.add('active');
        if (firstHideInfo) {
            firstHideInfo.classList.add('active');
        }
    }

    rotationInterval = setInterval(activateRandomService, 7000);
}

function initServicesHandlers() {
    const headings = document.querySelectorAll('.heading');

    if (headings.length === 0) {
        return;
    }
    
    headings.forEach(heading => {
        heading.addEventListener('click', function() {
            const services = this.closest('.services');
            const hideInfo = this.nextElementSibling;
            
            if (!services) return;

            document.querySelectorAll('.services').forEach(item => {
                if (item !== services) {
                    item.classList.remove('active');
                    const itemHideInfo = item.querySelector('.hide-info');
                    if (itemHideInfo) {
                        itemHideInfo.classList.remove('active');
                    }
                }
            });

            services.classList.toggle('active');
            if (hideInfo) {
                hideInfo.classList.toggle('active');
            }

            lastUserInteraction = Date.now();
        });
    });
}


document.addEventListener('DOMContentLoaded', function() {
    const button = document.querySelector('.portfolio-preview-button');
    
    if (!button) {
        console.error('Кнопка не найдена!');
        return;
    }
    
    button.addEventListener('click', function() {
        this.classList.toggle('active');
        const interfaceEl = this.closest('.portfolio-item__interface');
        const title = interfaceEl.querySelector('.portfolio-title');
        
        if (this.classList.contains('active')) {
            title.style.display = 'none';
            this.textContent = 'Закрыть предпросмотр';
            interfaceEl.classList.add('active');
        } else {
            title.style.display = '';
            this.textContent = 'Посмотреть';
            interfaceEl.classList.remove('active');
        }
    });
});


const options = document.querySelectorAll('.back-connect__options .connect-option');
const clientContact = document.querySelector('.client-contact span');
const inputContact = document.querySelector('.input-contact');

function updateContactField(mode) {
  if (!clientContact || !inputContact) return;

  inputContact.value = '';
  switch (mode) {
    case 'telegram':
      clientContact.textContent = 'Id Telegram';
      inputContact.placeholder = '@user123';
      inputContact.type = 'text';
      inputContact.maxLength = 33;
      inputContact.inputMode = 'text';
      if (!inputContact.value.startsWith('@')) {
        inputContact.value = '@' + inputContact.value.replace(/^@/, '');
      }
      break;

    case 'whatsapp':
      clientContact.textContent = 'Номер WhatsApp';
      inputContact.placeholder = '+7-XXX-XXX-XX-XX';
      inputContact.type = 'tel';
      inputContact.maxLength = 12;
      inputContact.inputMode = 'tel';
      if (!inputContact.value.startsWith('+')) {
        inputContact.value = '+' + inputContact.value.replace(/^\+/, '');
      }
      break;

    default: 
      clientContact.textContent = 'Номер телефона';
      inputContact.placeholder = '+7-XXX-XXX-XX-XX';
      inputContact.type = 'tel';
      inputContact.maxLength = 12;
      inputContact.inputMode = 'tel';
      if (!inputContact.value.startsWith('+')) {
        inputContact.value = '+' + inputContact.value.replace(/^\+/, '');
      }
      break;
  }
}

options.forEach(option => {
  option.addEventListener('click', function () {
    options.forEach(opt => opt.classList.remove('active'));
    this.classList.add('active');

    let mode = 'phone'; 
    if (this.classList.contains('tg-button')) {
      mode = 'telegram';
    } else if (this.classList.contains('wa-button')) {
      mode = 'whatsapp';
    }

    updateContactField(mode);
  });
});


if (inputContact) {
  inputContact.addEventListener('keydown', function (e) {
    if (e.code === 'Space') e.preventDefault();
  });

  inputContact.addEventListener('input', function () {
    const activeOption = document.querySelector('.connect-option.active');
    const isTelegram = activeOption && activeOption.classList.contains('tg-button');
    const prefix = isTelegram ? '@' : '+';

    let val = this.value.replace(/\s/g, '');    
    val = val.replace(/^[+@]+/, '');             

    if (isTelegram) {
      val = val.replace(/[^a-zA-Z0-9_]/g, '');
    } else {
      val = val.replace(/[^0-9]/g, '');
    }


    this.value = prefix + val;
  });
}




const activeOption = document.querySelector('.back-connect__options .connect-option.active');
if (activeOption) {
  let mode = 'phone';
  if (activeOption.classList.contains('tg-button')) mode = 'telegram';
  else if (activeOption.classList.contains('wa-button')) mode = 'whatsapp';
  updateContactField(mode);
}

function copyAndNotify(event, textToCopy) {
  event.preventDefault();
  
  const link = event.currentTarget; 
  const container = link.closest('.bottom-item');
  const icon = container ? container.querySelector('.icon-copied') : null;
  const originalText = '+7 (983) 324-38-77';

  navigator.clipboard.writeText(textToCopy).then(() => {
    link.textContent = 'Скопировано!';

    if (icon) {
      icon.classList.add('active');
    }

    setTimeout(() => {
      link.textContent = originalText;
      if (icon) {
        icon.classList.remove('active');
      }
    }, 2000);

  }).catch(err => {
    console.error('Не удалось скопировать: ', err);
  });
}




document.addEventListener('DOMContentLoaded', () => {
    const slider = document.querySelector('.main-content__slider');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (!slider || !prevBtn || !nextBtn) return;

    const getScrollAmount = () => {
        const slide = slider.querySelector('.slide');
        if (!slide) return 0;
        return slide.offsetWidth + 20; 
    };

    const updateButtonsState = () => {
        const scrollLeft = slider.scrollLeft;
        const maxScrollLeft = slider.scrollWidth - slider.clientWidth;

        prevBtn.disabled = scrollLeft <= 2;

        nextBtn.disabled = scrollLeft >= maxScrollLeft - 2;
    };

    nextBtn.addEventListener('click', () => {
        slider.scrollBy({
            left: getScrollAmount(),
            behavior: 'smooth'
        });
    });

    prevBtn.addEventListener('click', () => {
        slider.scrollBy({
            left: -getScrollAmount(),
            behavior: 'smooth'
        });
    });

    slider.addEventListener('scroll', updateButtonsState);

    updateButtonsState();
    window.addEventListener('resize', updateButtonsState);
});



document.addEventListener('DOMContentLoaded', function () {
    const toggleBtn = document.getElementById('toggle-prices-btn');
    const hiddenItems = document.querySelectorAll('.prices-block__item--hidden');
    let isExpanded = false;

    if (toggleBtn) {
        toggleBtn.addEventListener('click', function () {
            isExpanded = !isExpanded;

            hiddenItems.forEach(item => {
                if (isExpanded) {
                    item.classList.remove('prices-block__item--hidden');
                } else {
                    item.classList.add('prices-block__item--hidden');
                }
            });

            toggleBtn.textContent = isExpanded ? 'Скрыть полный список' : 'Показать все цены';

        });
    }
});


document.addEventListener('DOMContentLoaded', function() {
    initServicesHandlers();
});


const API_BASE = 'https://ray-code-server.vercel.app';
const API_URL = `${API_BASE}/api/request`;

const submitBtn = document.getElementById('submit-request');
const commentInput = document.querySelector('.textarea-comment');
const websiteHoneypot = document.getElementById('website');
const formLoadedAt = Date.now();

function getActiveMethod() {
  const active = document.querySelector('.back-connect__options .connect-option.active');
  if (!active) return 'phone';
  if (active.classList.contains('tg-button')) return 'telegram';
  if (active.classList.contains('wa-button')) return 'whatsapp';
  return 'phone';
}

function showToast(message) {
    let toast = document.querySelector('.custom-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'custom-toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    
    toast.classList.remove('show');
    void toast.offsetWidth; 
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

if (submitBtn) {
  submitBtn.addEventListener('click', async () => {
  if (submitBtn.disabled) return;

  const contactValue = inputContact ? inputContact.value.trim() : '';
  const actualContact = contactValue.replace(/^[+@]+/, '');

  if (!actualContact) {
      showToast('Укажите контакт для связи');
      
      if (inputContact) {
          inputContact.classList.add('error');
          inputContact.focus();
          
          inputContact.addEventListener('input', function clearError() {
              inputContact.classList.remove('error');
              inputContact.removeEventListener('input', clearError);
          }, { once: true });
      }
      return;
  }

  const payload = {
    contactMethod: getActiveMethod(),
    contact: contactValue, 
    message: commentInput ? commentInput.value.trim() : '',
    website: websiteHoneypot ? websiteHoneypot.value : '',
    formLoadedAt,
  };

    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Отправка...';
  
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (data.ok) {
      submitBtn.textContent = 'Заявка отправлена!';
      if (inputContact) inputContact.value = '';
      if (commentInput) commentInput.value = '';
    } else {
      throw new Error(data.error || 'Ошибка отправки');
    }
  } catch (err) {
    console.error(err);
    submitBtn.textContent = 'Ошибка, попробуйте ещё раз';
    submitBtn.disabled = false;
  } finally {
    setTimeout(() => {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 3000);
  }
});
}


const REVIEW_API_URL = `${API_BASE}/api/review`;
const REVIEWS_LATEST_URL = `${API_BASE}/api/reviews/latest`;
const REVIEWS_ALL_URL = `${API_BASE}/api/reviews/all`;

const reviewModalEl = document.getElementById('ModalReview');
const reviewModal2El = document.getElementById('ModalReview2');
const serviceInput = document.getElementById('modal-service-review');
const ratingButtons = document.querySelectorAll('.modal-review-buttons .button');
const ratingButtonsWrap = document.querySelector('.modal-review-buttons');
const reviewNameInput = document.getElementById('modal-client-name');
const reviewCommentInput = document.getElementById('modal-comment-text');
const reviewWebsiteHoneypot = document.getElementById('review-website');
const submitReviewBtn = document.getElementById('submit-review-btn');

let reviewFormOpenedAt = Date.now();

function getSelectedRating() {
  const active = document.querySelector('.modal-review-buttons .button.active');
  return active ? active.dataset.value : null;
}

function clearReviewErrors() {
  [serviceInput, reviewNameInput].forEach((el) => el && el.classList.remove('error'));
  if (ratingButtonsWrap) ratingButtonsWrap.classList.remove('error');
}

function resetReviewForm() {
  if (serviceInput) serviceInput.value = '';
  if (reviewNameInput) reviewNameInput.value = 'Гость';
  if (reviewCommentInput) reviewCommentInput.value = '';
  ratingButtons.forEach((b) => b.classList.remove('active'));
  clearReviewErrors();
}

ratingButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    ratingButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    if (ratingButtonsWrap) ratingButtonsWrap.classList.remove('error');
  });
});

if (reviewModalEl) {
  reviewModalEl.addEventListener('show.bs.modal', () => {
    reviewFormOpenedAt = Date.now();
  });
}

if (serviceInput) {
  serviceInput.addEventListener('input', () => serviceInput.classList.remove('error'));
}
if (reviewNameInput) {
  reviewNameInput.addEventListener('input', () => reviewNameInput.classList.remove('error'));
}

if (submitReviewBtn) {
  submitReviewBtn.addEventListener('click', async () => {
    if (submitReviewBtn.classList.contains('disabled')) return;

    clearReviewErrors();

    const service = serviceInput ? serviceInput.value.trim() : '';
    const name = reviewNameInput ? reviewNameInput.value.trim() : '';
    const comment = reviewCommentInput ? reviewCommentInput.value.trim() : '';
    const rating = getSelectedRating();

    let firstInvalid = null;

    if (!service) {
      serviceInput.classList.add('error');
      firstInvalid = firstInvalid || serviceInput;
    }
    if (!rating) {
      if (ratingButtonsWrap) ratingButtonsWrap.classList.add('error');
      firstInvalid = firstInvalid || ratingButtonsWrap;
    }
    if (!name) {
      reviewNameInput.classList.add('error');
      firstInvalid = firstInvalid || reviewNameInput;
    }

    if (firstInvalid) {
      showToast('Заполните обязательные поля отзыва');
      if (firstInvalid.focus) firstInvalid.focus();
      return;
    }

    const payload = {
      service,
      rating,
      name,
      comment,
      website: reviewWebsiteHoneypot ? reviewWebsiteHoneypot.value : '',
      formLoadedAt: reviewFormOpenedAt,
    };

    submitReviewBtn.classList.add('disabled');
    const originalText = submitReviewBtn.textContent;
    submitReviewBtn.textContent = 'Отправка...';

    try {
      const res = await fetch(REVIEW_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (data.ok) {
        resetReviewForm();

        if (window.bootstrap && reviewModalEl && reviewModal2El) {
          const modal1 = window.bootstrap.Modal.getOrCreateInstance(reviewModalEl);
          const modal2 = window.bootstrap.Modal.getOrCreateInstance(reviewModal2El);
          modal1.hide();
          modal2.show();
        }
      } else {
        throw new Error(data.error || 'Ошибка отправки отзыва');
      }
    } catch (err) {
      console.error(err);
      showToast('Не удалось отправить отзыв, попробуйте позже');
    } finally {
      submitReviewBtn.classList.remove('disabled');
      submitReviewBtn.textContent = originalText;
    }
  });
}


function showReviewsEmptyState(container) {
  if (!container || container.querySelector('.reviews-empty')) return;
  const empty = document.createElement('p');
  empty.className = 'reviews-empty';
  empty.textContent = 'Отзывов пока нет. Будьте первым!';
  container.appendChild(empty);
}

async function loadLatestReviews() {
  const container = document.querySelector('.reviews-block .reviews');
  const slots = document.querySelectorAll('[data-review-slot]');

  try {
    const res = await fetch(REVIEWS_LATEST_URL);
    const data = await res.json();

    if (!data.ok || !Array.isArray(data.reviews)) {
      throw new Error('Некорректный ответ сервера');
    }

    if (data.reviews.length === 0) {
      showReviewsEmptyState(container);
      return;
    }

    data.reviews.forEach((review, i) => {
      const slot = slots[i];
      if (!slot) return;

      const ratingSpan = slot.querySelector('.review-rating');
      if (ratingSpan) {
        ratingSpan.textContent = review.rating === 'positive' ? 'Положительный' : 'Отрицательный';
        ratingSpan.classList.remove('positive', 'negative');
        ratingSpan.classList.add(review.rating);
      }

      const nameEl = slot.querySelector('.name-client');
      if (nameEl) nameEl.textContent = review.name;

      const commentEl = slot.querySelector('.comment');
      if (commentEl) commentEl.textContent = review.comment || '—';

      const serviceEl = slot.querySelector('.name-service');
      if (serviceEl) serviceEl.textContent = review.service;

      slot.style.display = '';
    });
  } catch (err) {
    console.error('Не удалось загрузить отзывы:', err);
    showReviewsEmptyState(container);
  }

    function toggleReviewSkeletons(container, show, count = 2) {
      if (!container) return;
      container.querySelectorAll('.reviews__item.is-skeleton').forEach((el) => el.remove());
      if (!show) return;
    
      for (let i = 0; i < count; i++) {
        const skel = document.createElement('div');
        skel.className = 'reviews__item is-skeleton';
        skel.innerHTML = `
          <div class="review">
            <div class="skeleton-line skeleton-line--sm skeleton-shimmer"></div>
            <div class="skeleton-line skeleton-line--md skeleton-shimmer"></div>
            <div class="skeleton-line skeleton-line--lg skeleton-shimmer"></div>
            <div class="skeleton-line skeleton-line--md skeleton-shimmer" style="margin-top:auto;margin-bottom:0;"></div>
          </div>
        `;
        container.appendChild(skel);
      }
    }
}

function buildReviewCard(review) {
  const item = document.createElement('div');
  item.className = 'reviews__item';

  item.innerHTML = `
    <div class="review">
      <div class="review-title">
        <span>Отзыв:</span> <span class="review-rating"></span>
      </div>
      <div class="review-name">
        <span>Клиент:</span> <span class="name-client"></span>
      </div>
      <div class="review-comment">
        <span>Комментарий:</span> <span class="comment"></span>
      </div>
      <div class="review-service">
        <span>Оказаная услуга:</span> <span class="name-service"></span>
      </div>
    </div>
  `;

  const ratingSpan = item.querySelector('.review-rating');
  ratingSpan.textContent = review.rating === 'positive' ? 'Положительный' : 'Отрицательный';
  ratingSpan.classList.add(review.rating);

  item.querySelector('.name-client').textContent = review.name;
  item.querySelector('.comment').textContent = review.comment || '—';
  item.querySelector('.name-service').textContent = review.service;

  return item;
}

async function loadAllReviews() {
  const reviewsContainer = document.querySelector('#reviews-page .reviews');
  if (!reviewsContainer) return;

  reviewsContainer.querySelectorAll('[data-review-slot]').forEach((el) => el.remove());

  try {
    const res = await fetch(REVIEWS_ALL_URL);
    const data = await res.json();

    if (!data.ok || !Array.isArray(data.reviews)) {
      throw new Error('Некорректный ответ сервера');
    }

    if (data.reviews.length === 0) {
      showReviewsEmptyState(reviewsContainer);
      return;
    }

    data.reviews.forEach((review) => {
      reviewsContainer.appendChild(buildReviewCard(review));
    });
  } catch (err) {
    console.error('Не удалось загрузить отзывы:', err);
    showReviewsEmptyState(reviewsContainer);
  }

    function toggleReviewSkeletons(container, show, count = 2) {
      if (!container) return;
      container.querySelectorAll('.reviews__item.is-skeleton').forEach((el) => el.remove());
      if (!show) return;
    
      for (let i = 0; i < count; i++) {
        const skel = document.createElement('div');
        skel.className = 'reviews__item is-skeleton';
        skel.innerHTML = `
          <div class="review">
            <div class="skeleton-line skeleton-line--sm skeleton-shimmer"></div>
            <div class="skeleton-line skeleton-line--md skeleton-shimmer"></div>
            <div class="skeleton-line skeleton-line--lg skeleton-shimmer"></div>
            <div class="skeleton-line skeleton-line--md skeleton-shimmer" style="margin-top:auto;margin-bottom:0;"></div>
          </div>
        `;
        container.appendChild(skel);
      }
    }
}


function fillBreadcrumbTitle() {
  const currentPageEl = document.querySelector('.page-link .current-page');
  if (!currentPageEl) return;

  const metaBreadcrumb = document.querySelector('meta[name="breadcrumb"]');
  const label = (metaBreadcrumb && metaBreadcrumb.content) || document.title;

  if (label) currentPageEl.textContent = label;
}

document.addEventListener('DOMContentLoaded', () => {
  fillBreadcrumbTitle();

  if (document.getElementById('reviews-page')) {
    loadAllReviews();
  } else {
    loadLatestReviews();
  }
});


document.addEventListener('DOMContentLoaded', () => {
  const block = document.getElementById('portfolio');
  const slider = document.getElementById('portfolio-slider');
  if (!block || !slider) return;

  const originalSlides = Array.from(slider.querySelectorAll('.portfolio-item'));
  const realCount = originalSlides.length;
  if (realCount === 0) return;

  const dotsContainer = document.getElementById('portfolio-dots');

  // Дублируем набор слайдов один раз (итого 2 * N), чтобы край перехлёста всегда был далеко за экраном
  originalSlides.forEach((slide, idx) => {
    slide.dataset.realIndex = String(idx);
    const clone = slide.cloneNode(true);
    clone.classList.remove('is-active');
    clone.dataset.realIndex = String(idx);
    slider.appendChild(clone);
  });

  const items = Array.from(slider.querySelectorAll('.portfolio-item'));
  const totalCount = items.length;
  const colorCache = new Map();

  let currentPos = 0;      // текущая позиция (целое число = центрированный слайд)
  let dragOffset = 0;      // смещение в долях слайда во время перетаскивания
  let activeRealIndex = 0;

  // Запрещаем стандартное перетаскивание картинок/ссылок браузером
  slider.addEventListener('dragstart', (e) => e.preventDefault());

  // Предпросмотр (работает и на дублях)
  slider.addEventListener('click', (e) => {
    const btn = e.target.closest('.portfolio-preview-button');
    if (!btn) return;
    const slide = btn.closest('.portfolio-item');
    if (!slide || !slide.classList.contains('is-active')) return;

    e.preventDefault();
    btn.classList.toggle('active');
    const interfaceEl = btn.closest('.portfolio-item__interface');
    const title = interfaceEl?.querySelector('.portfolio-title');

    if (btn.classList.contains('active')) {
      if (title) title.style.display = 'none';
      btn.textContent = 'Закрыть предпросмотр';
      interfaceEl.classList.add('active');
    } else {
      if (title) title.style.display = '';
      btn.textContent = 'Посмотреть';
      interfaceEl.classList.remove('active');
    }
  });

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }
    return [h * 360, s, l];
  }

  function hslCss(h, s, l, alpha = 0.85) {
    return `hsla(${Math.round(h)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%, ${alpha})`;
  }

  function hueDistance(h1, h2) {
    const diff = Math.abs(h1 - h2);
    return Math.min(diff, 360 - diff);
  }

  function parseFallback(attr) {
    if (attr && attr.includes(',')) {
      const parts = attr.split(',').map((s) => s.trim());
      return [parts[0], parts[1]];
    }
    return ['hsla(24, 100%, 50%, 0.85)', 'hsla(337, 100%, 51%, 0.85)'];
  }

  function extractTwoGlowColors(imgSrc, fallbackAttr) {
    if (!imgSrc) return Promise.resolve(parseFallback(fallbackAttr));
    if (colorCache.has(imgSrc)) {
      return Promise.resolve(colorCache.get(imgSrc));
    }

    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';

      img.onload = () => {
        try {
          const size = 64;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(img, 0, 0, size, size);

          const { data } = ctx.getImageData(0, 0, size, size);
          const bins = Array.from({ length: 24 }, () => ({
            score: 0, hSum: 0, sSum: 0, lSum: 0, count: 0
          }));

          let total = 0;
          let lightCount = 0;
          let silverCount = 0;

          for (let i = 0; i < data.length; i += 4) {
            if (data[i + 3] < 128) continue;
            total++;

            const [h, s, l] = rgbToHsl(data[i], data[i + 1], data[i + 2]);

            if (l < 0.13) continue;

            if (l > 0.86 && s < 0.25) {
              lightCount++;
              continue;
            }

            if (s < 0.20 && l >= 0.22 && l <= 0.82) {
              silverCount++;
              continue;
            }

            const binIndex = Math.floor((h % 360) / 15);
            const weight = (0.35 + s * 1.4) * (1 - Math.abs(l - 0.55) * 0.45);
            const bin = bins[binIndex];
            bin.score += weight;
            bin.hSum += h * weight;
            bin.sSum += s * weight;
            bin.lSum += l * weight;
            bin.count++;
          }

          const ranked = bins
            .filter((b) => b.score > 0)
            .map((b) => ({
              score: b.score,
              h: b.hSum / b.score,
              s: b.sSum / b.score,
              l: b.lSum / b.score
            }))
            .sort((a, b) => b.score - a.score);

          let glow1 = 'hsla(24, 100%, 50%, 0.85)';
          let glow2 = 'hsla(337, 100%, 51%, 0.85)';

          if (ranked.length > 0) {
            const c1 = ranked[0];
            const s1 = Math.max(c1.s, 0.65);
            const l1 = Math.min(Math.max(c1.l, 0.48), 0.62);
            glow1 = hslCss(c1.h, s1, l1, 0.85);

            const second = ranked.find(
              (c) => hueDistance(c.h, c1.h) >= 28 && c.score >= c1.score * 0.12
            );

            if (second) {
              const s2 = Math.max(second.s, 0.58);
              const l2 = Math.min(Math.max(second.l, 0.46), 0.62);
              glow2 = hslCss(second.h, s2, l2, 0.85);
            } else if (lightCount / Math.max(total, 1) > 0.18) {
              glow2 = 'rgba(240, 243, 248, 0.72)';
            } else if (silverCount / Math.max(total, 1) > 0.15) {
              glow2 = 'rgba(176, 184, 196, 0.75)';
            } else {
              glow2 = hslCss((c1.h + 40) % 360, s1 * 0.9, l1, 0.8);
            }
          } else if (lightCount > silverCount) {
            glow1 = 'rgba(235, 238, 245, 0.72)';
            glow2 = 'rgba(165, 175, 190, 0.72)';
          }

          const result = [glow1, glow2];
          colorCache.set(imgSrc, result);
          resolve(result);
        } catch {
          resolve(parseFallback(fallbackAttr));
        }
      };

      img.onerror = () => resolve(parseFallback(fallbackAttr));
      img.src = imgSrc;
    });
  }

  async function updateGlowForSlide(realIndex) {
    const slide = originalSlides[realIndex];
    if (!slide) return;
    const [c1, c2] = await extractTwoGlowColors(slide.dataset.img, slide.dataset.glowFallback);

    if (activeRealIndex === realIndex) {
      block.style.setProperty('--glow-1', c1);
      block.style.setProperty('--glow-2', c2);
    }
  }

  // Точки пагинации
  const dots = originalSlides.map((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'portfolio-dot' + (idx === 0 ? ' is-active' : '');
    dot.setAttribute('aria-label', `Слайд ${idx + 1}`);
    dot.addEventListener('click', () => goToRealIndex(idx));
    dotsContainer?.appendChild(dot);
    return dot;
  });

  function mod(n, m) {
    return ((n % m) + m) % m;
  }

  function getStepWidth() {
    return items[0].offsetWidth || 600;
  }

  function render() {
    const pos = currentPos + dragOffset;
    const step = getStepWidth();
    const half = totalCount / 2;

    let closestItem = null;
    let minAbsRel = Infinity;

    items.forEach((item, i) => {
      // Относительная позиция слайда вокруг центра в диапазоне [-half, +half]
      let rel = mod(i - pos, totalCount);
      if (rel > half) rel -= totalCount;

      const absRel = Math.abs(rel);
      if (absRel < minAbsRel) {
        minAbsRel = absRel;
        closestItem = item;
      }

      // Прячем дальний край перехлёста, чтобы не пролетал через экран
      if (absRel > half - 0.6) {
        item.style.opacity = '0';
        item.style.pointerEvents = 'none';
      } else {
        item.style.opacity = '';
        item.style.pointerEvents = '';
      }

      const scale = Math.max(0.88, 1 - Math.min(absRel, 1) * 0.12);
      const xPx = rel * step;

      item.style.transform = `translate3d(calc(-50% + ${xPx}px), -50%, 0) scale(${scale})`;
      item.classList.toggle('is-active', absRel < 0.5);
    });

    if (closestItem) {
      const newReal = Number(closestItem.dataset.realIndex);
      if (newReal !== activeRealIndex) {
        activeRealIndex = newReal;
        dots.forEach((d, idx) => d.classList.toggle('is-active', idx === newReal));
        updateGlowForSlide(newReal);
      }
    }
  }

  function goToRealIndex(targetReal) {
    const currentReal = mod(currentPos, realCount);
    let diff = targetReal - currentReal;
    if (diff > realCount / 2) diff -= realCount;
    if (diff < -realCount / 2) diff += realCount;

    currentPos = mod(currentPos + diff, totalCount);
    dragOffset = 0;
    render();
  }

  // Клик по боковому слайду — центрируем его по кратчайшему пути
  let suppressClick = false;

  items.forEach((item, i) => {
    item.addEventListener('click', (e) => {
      if (suppressClick) {
        e.preventDefault();
        return;
      }
      const half = totalCount / 2;
      let rel = mod(i - currentPos, totalCount);
      if (rel > half) rel -= totalCount;

      if (Math.abs(rel) >= 0.5) {
        e.preventDefault();
        currentPos = mod(currentPos + Math.round(rel), totalCount);
        render();
      }
    });
  });

  // Перетаскивание мышкой и свайп на телефоне (Pointer Events)
  let isDragging = false;
  let startX = 0;
  let lastX = 0;
  let lastTime = 0;
  let velocity = 0;

  slider.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isDragging = true;
    suppressClick = false;
    startX = e.clientX;
    lastX = e.clientX;
    lastTime = performance.now();
    velocity = 0;
    dragOffset = 0;
    slider.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) suppressClick = true;

    const now = performance.now();
    const dt = Math.max(now - lastTime, 1);
    velocity = (e.clientX - lastX) / dt; // px/ms
    lastX = e.clientX;
    lastTime = now;

    dragOffset = -dx / getStepWidth();
    render();
  });

  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    slider.classList.remove('is-dragging');

    const step = getStepWidth();
    const dx = lastX - startX;

    // Лёгкое перелистывание: достаточно сдвига > 45px или быстрого взмаха
    let deltaSlides = 0;
    if (Math.abs(dx) > 45 || Math.abs(velocity) > 0.35) {
      deltaSlides = dx < 0 ? Math.max(1, Math.round(-dx / step)) : -Math.max(1, Math.round(dx / step));
    }

    currentPos = mod(currentPos + deltaSlides, totalCount);
    dragOffset = 0;
    render();

    setTimeout(() => { suppressClick = false; }, 50);
  }

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  // Горизонтальная прокрутка колесом / тачпадом
  let wheelLock = false;
  slider.addEventListener('wheel', (e) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (Math.abs(delta) < 10) return;

    e.preventDefault();
    if (wheelLock) return;
    wheelLock = true;

    currentPos = mod(currentPos + (delta > 0 ? 1 : -1), totalCount);
    render();

    setTimeout(() => { wheelLock = false; }, 220);
  }, { passive: false });

  window.addEventListener('resize', render);

  // Старт
  render();
  updateGlowForSlide(0);
});


document.addEventListener('DOMContentLoaded', () => {
  const portfolioPage = document.getElementById('portfolio-page');
  const modalEl = document.getElementById('ModalPortfolioCase');
  if (!portfolioPage || !modalEl) return;

  const titleEl = document.getElementById('ModalPortfolioCaseLabel');
  const mainImgEl = document.getElementById('case-modal-main-img');
  const thumbsEl = document.getElementById('case-modal-thumbs');
  const prevBtn = document.getElementById('case-modal-prev');
  const nextBtn = document.getElementById('case-modal-next');
  const tagsEl = document.getElementById('case-modal-tags');
  const descEl = document.getElementById('case-modal-desc');
  const linkEl = document.getElementById('case-modal-link');

  let galleryImages = [];
  let galleryIndex = 0;

  function renderGalleryImage(idx) {
    if (!galleryImages.length) return;
    galleryIndex = (idx + galleryImages.length) % galleryImages.length;
    mainImgEl.src = galleryImages[galleryIndex];

    const thumbButtons = thumbsEl.querySelectorAll('.case-modal__thumb');
    thumbButtons.forEach((btn, i) => btn.classList.toggle('is-active', i === galleryIndex));
  }

  prevBtn?.addEventListener('click', () => renderGalleryImage(galleryIndex - 1));
  nextBtn?.addEventListener('click', () => renderGalleryImage(galleryIndex + 1));

  portfolioPage.addEventListener('click', (e) => {
    const trigger = e.target.closest('.portfolio-description');
    if (!trigger) return;

    const item = trigger.closest('.portfolio-item');
    if (!item) return;

    const title = item.dataset.title || item.querySelector('.portfolio-title')?.textContent.trim() || 'Кейс';
    const description = item.dataset.description || '';
    const tags = (item.dataset.tags || '')
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    // Если data-images не указан, берём картинку из background-image
    let images = (item.dataset.images || '')
      .split(',')
      .map((src) => src.trim())
      .filter(Boolean);

    if (images.length === 0) {
      const bg = getComputedStyle(item).backgroundImage;
      const match = bg.match(/url\(["']?([^"')]+)["']?\)/);
      if (match) images = [match[1]];
    }

    titleEl.textContent = title;
    mainImgEl.alt = title;
    descEl.textContent = description;

    // Теги
    tagsEl.innerHTML = '';
    tagsEl.style.display = tags.length ? 'flex' : 'none';
    tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'case-modal__tag';
      span.textContent = tag;
      tagsEl.appendChild(span);
    });

    // Ссылка на сайт (если есть кнопка внутри карточки)
    const siteLink = item.querySelector('.portfolio-item__interface a.button[href]');
    if (siteLink && siteLink.getAttribute('href') !== 'javascript:void(0)') {
      linkEl.href = siteLink.href;
      linkEl.style.display = '';
    } else {
      linkEl.style.display = 'none';
    }

    // Галерея
    galleryImages = images;
    thumbsEl.innerHTML = '';
    const hasMultiple = images.length > 1;
    prevBtn.style.display = hasMultiple ? 'flex' : 'none';
    nextBtn.style.display = hasMultiple ? 'flex' : 'none';
    thumbsEl.style.display = hasMultiple ? 'flex' : 'none';

    if (hasMultiple) {
      images.forEach((src, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'case-modal__thumb' + (i === 0 ? ' is-active' : '');
        btn.innerHTML = `<img src="${src}" alt="${title} — фото ${i + 1}">`;
        btn.addEventListener('click', () => renderGalleryImage(i));
        thumbsEl.appendChild(btn);
      });
    }

    renderGalleryImage(0);

    if (window.bootstrap) {
      window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }
  });
});



(() => {
  const mouse = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.35 };
  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;

  // Подсветка за курсором
  window.addEventListener('pointermove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    document.documentElement.style.setProperty('--mx', e.clientX + 'px');
    document.documentElement.style.setProperty('--my', e.clientY + 'px');
  }, { passive: true });

  // Импульс движения при скролле
  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    const delta = currentScrollY - lastScrollY;
    lastScrollY = currentScrollY;
    scrollVelocity += delta * 0.12;
  }, { passive: true });

  // Частицы на Canvas
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  const connectDistance = 160;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(72, Math.max(28, Math.floor((canvas.width * canvas.height) / 22000)));
    particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 0.8,
      depth: Math.random() * 0.7 + 0.4,
      color: i % 3 === 0 ? '#ffca1b' : i % 3 === 1 ? '#ff0064' : '#ffffff'
    }));
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Плавное затухание инерции скролла
    const currentShift = scrollVelocity;
    scrollVelocity *= 0.88;
    if (Math.abs(scrollVelocity) < 0.01) scrollVelocity = 0;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy - currentShift * p.depth;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0) p.y += canvas.height;
      if (p.y > canvas.height) p.y -= canvas.height;

      const dxm = mouse.x - p.x;
      const dym = mouse.y - p.y;
      const distM = Math.hypot(dxm, dym);
      if (distM < 150) {
        p.x -= dxm * 0.008;
        p.y -= dym * 0.008;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.75;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < connectDistance) {
          const alpha = 0.32 * (1 - dist / connectDistance);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = 'rgba(255, 255, 255, ' + alpha.toFixed(3) + ')';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(drawParticles);
  }

  requestAnimationFrame(drawParticles);
})();



document.addEventListener('DOMContentLoaded', () => {
  const slider = document.querySelector('.main-blocks');
  if (!slider) return;

  const originalSlides = Array.from(slider.querySelectorAll('.block-window'));
  const realCount = originalSlides.length;
  if (realCount === 0) return;

  // Создаём блок с точками под .main-blocks
  const nav = document.createElement('div');
  nav.className = 'main-blocks-nav';
  const dotsContainer = document.createElement('div');
  dotsContainer.className = 'portfolio-dots glass';
  nav.appendChild(dotsContainer);
  slider.insertAdjacentElement('afterend', nav);

  // Дублируем слайды для бесконечной прокрутки на мобильных
  originalSlides.forEach((slide, idx) => {
    slide.dataset.realIndex = String(idx);
    const clone = slide.cloneNode(true);
    clone.dataset.clone = 'true';
    clone.dataset.realIndex = String(idx);
    slider.appendChild(clone);
  });

  const items = Array.from(slider.querySelectorAll('.block-window'));
  const totalCount = items.length;

  let currentPos = 0;
  let dragOffset = 0;
  let activeRealIndex = 0;
  let suppressClick = false;
  let isDragging = false;
  let startX = 0;
  let lastX = 0;
  let lastTime = 0;
  let velocity = 0;

  const isMobileMode = () => window.innerWidth <= 991;

  const dots = originalSlides.map((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'portfolio-dot' + (idx === 0 ? ' is-active' : '');
    dot.setAttribute('aria-label', `Окно ${idx + 1}`);
    dot.addEventListener('click', () => {
      if (!isMobileMode()) return;
      goToRealIndex(idx);
    });
    dotsContainer.appendChild(dot);
    return dot;
  });

  function mod(n, m) {
    return ((n % m) + m) % m;
  }

  function getStepWidth() {
    return (items[0].offsetWidth || 260) * 0.85;
  }

  function resetDesktopStyles() {
    items.forEach((item) => {
      item.style.transform = '';
      item.style.opacity = '';
      item.style.pointerEvents = '';
      item.classList.remove('is-active');
    });
  }

  function render() {
    if (!isMobileMode()) {
      resetDesktopStyles();
      return;
    }

    const pos = currentPos + dragOffset;
    const step = getStepWidth();
    const half = totalCount / 2;

    let closestItem = null;
    let minAbsRel = Infinity;

    items.forEach((item, i) => {
      let rel = mod(i - pos, totalCount);
      if (rel > half) rel -= totalCount;

      const absRel = Math.abs(rel);
      if (absRel < minAbsRel) {
        minAbsRel = absRel;
        closestItem = item;
      }

      if (absRel > half - 0.6) {
        item.style.opacity = '0';
        item.style.pointerEvents = 'none';
      } else {
        item.style.opacity = '';
        item.style.pointerEvents = '';
      }

      const scale = Math.max(0.86, 1 - Math.min(absRel, 1) * 0.14);
      const xPx = rel * step;
      const rotateDeg = Math.max(-1, Math.min(1, rel)) * 3;

      item.style.transform = `translate3d(calc(-50% + ${xPx}px), -50%, 0) scale(${scale}) rotate(${rotateDeg.toFixed(2)}deg)`;
      item.classList.toggle('is-active', absRel < 0.5);
    });

    if (closestItem) {
      const newReal = Number(closestItem.dataset.realIndex);
      if (newReal !== activeRealIndex) {
        activeRealIndex = newReal;
        dots.forEach((d, idx) => d.classList.toggle('is-active', idx === newReal));
      }
    }
  }

  function goToRealIndex(targetReal) {
    const currentReal = mod(currentPos, realCount);
    let diff = targetReal - currentReal;
    if (diff > realCount / 2) diff -= realCount;
    if (diff < -realCount / 2) diff += realCount;

    currentPos = mod(currentPos + diff, totalCount);
    dragOffset = 0;
    render();
  }

  slider.addEventListener('dragstart', (e) => e.preventDefault());

  items.forEach((item, i) => {
    item.addEventListener('click', (e) => {
      if (!isMobileMode()) return;
      if (suppressClick) {
        e.preventDefault();
        return;
      }
      const half = totalCount / 2;
      let rel = mod(i - currentPos, totalCount);
      if (rel > half) rel -= totalCount;

      if (Math.abs(rel) >= 0.5) {
        e.preventDefault();
        currentPos = mod(currentPos + Math.round(rel), totalCount);
        render();
      }
    });
  });

  slider.addEventListener('pointerdown', (e) => {
    if (!isMobileMode()) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isDragging = true;
    suppressClick = false;
    startX = e.clientX;
    lastX = e.clientX;
    lastTime = performance.now();
    velocity = 0;
    dragOffset = 0;
    slider.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging || !isMobileMode()) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) suppressClick = true;

    const now = performance.now();
    const dt = Math.max(now - lastTime, 1);
    velocity = (e.clientX - lastX) / dt;
    lastX = e.clientX;
    lastTime = now;

    dragOffset = -dx / getStepWidth();
    render();
  });

  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    slider.classList.remove('is-dragging');

    const step = getStepWidth();
    const dx = lastX - startX;

    let deltaSlides = 0;
    if (Math.abs(dx) > 40 || Math.abs(velocity) > 0.35) {
      deltaSlides = dx < 0 ? Math.max(1, Math.round(-dx / step)) : -Math.max(1, Math.round(dx / step));
    }

    currentPos = mod(currentPos + deltaSlides, totalCount);
    dragOffset = 0;
    render();

    setTimeout(() => { suppressClick = false; }, 50);
  }

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  window.addEventListener('resize', render);
  render();
});




document.addEventListener('DOMContentLoaded', () => {
  const modalEl = document.getElementById('ModalVideoPlayer');
  const modalVideo = document.getElementById('modal-player-video');
  const cpPlay = document.getElementById('cp-play');
  const cpSeek = document.getElementById('cp-seek');
  const cpTime = document.getElementById('cp-time');
  const cpMute = document.getElementById('cp-mute');
  const cpFull = document.getElementById('cp-full');
  const playerWrap = document.getElementById('custom-player');

  const formatTime = (sec) => {
    if (!Number.isFinite(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Настройка всех видео в .block-window (включая мобильные клоны)
  document.querySelectorAll('.block-window').forEach((card) => {
    const video = card.querySelector('video');
    const pauseBtn = card.querySelector('.button-pause');
    if (!video) return;

    // Останавливаем после 1 просмотра, даже если в HTML остался loop
    video.loop = false;
    video.removeAttribute('loop');

    const syncCardBtn = () => {
      if (pauseBtn) pauseBtn.classList.toggle('is-paused', video.paused || video.ended);
    };

    video.addEventListener('play', syncCardBtn);
    video.addEventListener('pause', syncCardBtn);
    video.addEventListener('ended', () => {
      video.pause();
      syncCardBtn();
    });

    syncCardBtn();
  });

  // Делегирование кликов по кнопкам внутри .block-window
  document.addEventListener('click', (e) => {
    const pauseBtn = e.target.closest('.button-pause');
    if (pauseBtn) {
      e.stopPropagation();
      const card = pauseBtn.closest('.block-window');
      const video = card?.querySelector('video');
      if (!video) return;

      if (video.paused || video.ended) {
        if (video.ended) video.currentTime = 0;
        video.play();
      } else {
        video.pause();
      }
      return;
    }

    const expandBtn = e.target.closest('.button-arrow-all');
    if (expandBtn) {
      e.stopPropagation();
      const card = expandBtn.closest('.block-window');
      const cardVideo = card?.querySelector('video');
      if (!cardVideo || !modalEl || !modalVideo) return;

      const src = cardVideo.currentSrc || cardVideo.getAttribute('src');
      if (src && modalVideo.getAttribute('src') !== src) {
        modalVideo.src = src;
      }

      // Ставим мини-видео на паузу и запускаем в модалке со звуком
      cardVideo.pause();
      modalVideo.currentTime = 0;
      modalVideo.muted = false;
      cpMute?.classList.remove('is-muted');

      if (window.bootstrap) {
        window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
      }
      modalVideo.play().catch(() => {});
    }
  });

  // Логика кастомного плеера в модалке
  if (modalVideo && modalEl) {
    const syncModalPlay = () => {
      cpPlay?.classList.toggle('is-paused', modalVideo.paused || modalVideo.ended);
    };

    const toggleModalPlay = () => {
      if (modalVideo.paused || modalVideo.ended) {
        if (modalVideo.ended) modalVideo.currentTime = 0;
        modalVideo.play();
      } else {
        modalVideo.pause();
      }
    };

    cpPlay?.addEventListener('click', toggleModalPlay);
    modalVideo.addEventListener('click', toggleModalPlay);
    modalVideo.addEventListener('play', syncModalPlay);
    modalVideo.addEventListener('pause', syncModalPlay);
    modalVideo.addEventListener('ended', syncModalPlay);

    modalVideo.addEventListener('loadedmetadata', () => {
      cpTime.textContent = `0:00 / ${formatTime(modalVideo.duration)}`;
    });

    modalVideo.addEventListener('timeupdate', () => {
      if (!modalVideo.duration) return;
      cpSeek.value = ((modalVideo.currentTime / modalVideo.duration) * 100).toFixed(1);
      cpTime.textContent = `${formatTime(modalVideo.currentTime)} / ${formatTime(modalVideo.duration)}`;
    });

    cpSeek?.addEventListener('input', () => {
      if (!modalVideo.duration) return;
      modalVideo.currentTime = (cpSeek.value / 100) * modalVideo.duration;
    });

    cpMute?.addEventListener('click', () => {
      modalVideo.muted = !modalVideo.muted;
      cpMute.classList.toggle('is-muted', modalVideo.muted);
    });

    cpFull?.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        playerWrap?.requestFullscreen?.();
      } else {
        document.exitFullscreen?.();
      }
    });

    modalEl.addEventListener('hidden.bs.modal', () => {
      modalVideo.pause();
    });
  }
});


// 1. Прелоадер и запуск анимации первого экрана
(() => {
  document.body.classList.add('is-animating');
  const loader = document.getElementById('page-loader');

  const finishLoading = () => {
    if (document.body.classList.contains('is-loaded')) return;
    if (loader) loader.classList.add('is-hidden');
    document.body.classList.remove('is-animating');
    document.body.classList.add('is-loaded');
  };

  window.addEventListener('load', () => {
    setTimeout(finishLoading, 180);
  });

  // Страховка на случай медленных сторонних ресурсов
  setTimeout(finishLoading, 1500);
})();

// 2. Скелетоны для картинок и видео внутри .block-window_center
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.block-window_center').forEach((wrap) => {
    const img = wrap.querySelector('img');
    const video = wrap.querySelector('video');

    if (img) {
      if (img.complete && img.naturalWidth > 0) return;
      wrap.classList.add('is-loading');
      const done = () => wrap.classList.remove('is-loading');
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    } else if (video) {
      if (video.readyState >= 2) return;
      wrap.classList.add('is-loading');
      const done = () => wrap.classList.remove('is-loading');
      video.addEventListener('loadeddata', done, { once: true });
      video.addEventListener('error', done, { once: true });
    }
  });
});

