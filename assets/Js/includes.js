async function include(selector, url) {
  const element = document.querySelector(selector);
  if (!element) return;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Не удалось загрузить ${url}: ${response.status}`);
  }

  element.innerHTML = await response.text();
}

Promise.all([
  include('#header', 'components/header.html'),
  include('#footer', 'components/footer.html'),
])
  .then(() => {
  })
  .catch(console.error);
