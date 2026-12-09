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
