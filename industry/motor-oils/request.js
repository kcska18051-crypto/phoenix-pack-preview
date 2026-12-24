(() => {
  const dialog = document.getElementById('oil-request');
  const form = dialog.querySelector('form');
  const fallback = document.getElementById('oil-fallback');
  document.querySelectorAll('[aria-controls="oil-request"]').forEach(button => {
    button.addEventListener('click', () => {
      const product = button.closest('.fuel-product');
      form.elements.product.value = product ? product.querySelector('h3').textContent : '';
      fallback.hidden = true;
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  });
  document.getElementById('oil-close').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  form.oninput = () => { fallback.hidden = true; };
  form.onsubmit = event => {
    event.preventDefault();
    const fields = new FormData(form);
    const lines = [];
    for (const [key, label] of Object.entries({
      person: 'Имя', phone: 'Телефон', email: 'E-mail',
      product: 'Продукт', message: 'Сообщение'
    })) {
      const value = fields.get(key).trim();
      if (value) lines.push(label + ': ' + value);
    }
    const body = lines.join('\r\n');
    fallback.querySelector('textarea').value = body;
    fallback.hidden = false;
    fallback.scrollIntoView({block: 'nearest'});
    location.href = 'mailto:ark1196@yandex.ru?subject=' +
      encodeURIComponent(dialog.querySelector('h2').textContent) + '&body=' + encodeURIComponent(body);
  };
  if (location.hash === '#oil-request') dialog.showModal();
})();

(() => {
  const row = document.querySelector('.fuel-products');
  if (!row) return;
  const [prev, next] = document.querySelectorAll('.fuel-nav button');
  function update() {
    prev.disabled = row.scrollLeft < 2;
    next.disabled = row.scrollLeft + row.clientWidth >= row.scrollWidth - 2;
  }
  function move(direction) {
    row.scrollBy({left: direction * row.firstElementChild.offsetWidth,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  row.addEventListener('scroll', update, {passive: true});
  window.addEventListener('resize', update);
  update();
})();
