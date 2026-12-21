(() => {
  const dialog = document.getElementById('oil-request');
  const form = dialog.querySelector('form');
  const fallback = document.getElementById('oil-fallback');
  document.getElementById('oil-open').onclick = () => dialog.showModal();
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
    const lines = ['Прошу подобрать тару для моторного масла.'];
    for (const [key, label] of Object.entries({
      oil: 'Марка или вязкость масла', volume: 'Объём тары', quantity: 'Размер партии, шт.',
      details: 'Комментарий', person: 'Имя', phone: 'Телефон', email: 'E-mail'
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
