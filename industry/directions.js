(() => {
  const root = document.getElementById('industry');
  const tools = root.querySelector('.industry-tools');
  const menu = tools.querySelector('.industry-menu');
  const select = tools.querySelector('select');
  const search = tools.querySelector('input');
  const status = root.querySelector('.industry-status');
  const sections = [...root.querySelectorAll('section')];
  const normalize = text => text.toLowerCase().replaceAll('ё', 'е')
    .split(/[^а-яa-z0-9]+/).filter(Boolean)
    .map(word => word.replace(/^масел$/, 'масл').replace(/^клей$/, 'кле')
      .replace(/(ыми|ами|ого|ых|ые|ой|ов|ий|ая|ия|ие|а|ы|и|у|я|ь|о)$/, ''));
  const groups = sections.map((section, i) => {
    const title = section.querySelector('h2').textContent;
    const cards = [...section.querySelectorAll('a')].map(link => ({
      link, words: normalize(link.querySelector('h3').textContent + ' ' + link.querySelector('p').textContent)
    }));
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = title;
    const count = document.createElement('span');
    count.textContent = cards.length;
    button.append(count);
    menu.append(button);
    select.add(new Option(title, i));
    button.onclick = () => {
      select.value = i;
      choose();
    };
    return { section, button, cards, words: normalize(title) };
  });
  const all = new Option('Поиск по всем направлениям', 'all');
  all.disabled = true;
  select.add(all);
  let active = 0;
  function choose() {
    active = Number(select.value);
    search.value = '';
    update();
  }
  function update() {
    const query = normalize(search.value.replace(/(^|\s)(для|тара|тару)(?=\s|$)/gi, ' '));
    const searching = query.length > 0;
    select.value = searching ? 'all' : active;
    let total = 0;
    groups.forEach(({ section, button, cards, words }, i) => {
      button.setAttribute('aria-pressed', !searching && i === active);
      const matches = list => query.every(term => list.some(word => word.startsWith(term)));
      const entireGroup = searching && matches(words) && !cards.some(card => matches(card.words));
      let found = 0;
      cards.forEach(({link, words}) => {
        link.hidden = searching && !entireGroup && !matches(words);
        if (!link.hidden) found++;
      });
      section.hidden = searching ? !found : i !== active;
      total += found;
    });
    root.classList.toggle('industry-browsing', !searching);
    status.hidden = !searching;
    status.textContent = !searching ? '' : total ? 'Найдено направлений: ' + total :
      'Ничего не найдено. Попробуйте другое название или выберите группу.';
  }
  search.addEventListener('input', update);
  select.addEventListener('change', choose);
  update();
  tools.hidden = false;
})();
