(() => {
  const choice = document.querySelector('#layout-choice');
  const root = document.querySelector('#industry');
  const original = root.querySelector('.industry-list');
  const groups = original.querySelectorAll('section');
  const title = document.querySelector('#pagetitle');
  const heading = title.parentElement;
  const topic = title.closest('.topic');
  const compact = document.querySelector('#purpose');
  const options = compact.querySelectorAll('.purpose-categories button');
  const list = compact.querySelector('#purpose-links');
  const more = compact.querySelector('.purpose-other button');
  let active = 0;

  // Both previews share the same destinations and product labels.
  function makeLink(card) {
    const a = document.createElement('a');
    a.href = card.getAttribute('href');
    a.className = 'dark_link';
    const label = card.querySelector('h2,h3') || card;
    a.textContent = label.textContent.replace('→', '').trim();
    return a;
  }
  more.after(makeLink(original.querySelector('.industry-storage a')));
  const groupTitle = compact.querySelector('#purpose-title');
  const photos = {
    'gasoline': 'warehouse.webp',
    'motor-oils': 'oil.webp',
    'avtokhimii': 'range.jpg',
    'kraski': 'coatings.webp',
    'lakokrasochnoy-produktsii': 'range.jpg',
    'khimicheskikh-zhidkostey': 'line.jpg',
    'smoly': 'range.jpg',
    'rastvora': 'warehouse.webp',
    'pestitsidov': 'line.jpg'
  };
  function photoCard(source) {
    const a = makeLink(source);
    const key = a.href.split('/').at(-2).replace('zhestyanaya-tara-dlya-', '');
    const photo = document.createElement('img');
    photo.alt = '';
    photo.src = photos[key] ? './images/applications/' + photos[key] : source.querySelector('img').src;
    const label = document.createElement('span');
    label.textContent = a.textContent;
    a.className = 'purpose-photo rounded-4 ' + (photos[key] ? key : 'packshot');
    a.replaceChildren(photo, label);
    return a;
  }
  function displayGroup(index, expanded = false) {
    active = index;
    options.forEach((button,i) => {
      button.setAttribute('aria-pressed', i === index);
      button.setAttribute('aria-controls', list.id);
    });
    const links = [...groups[index].querySelectorAll('a')];
    groupTitle.textContent = groups[index].querySelector('h2').textContent;
    list.replaceChildren(...(expanded ? links : links.slice(0,3)).map(photoCard));
    more.hidden = links.length <= 3;
    more.textContent = expanded ? 'Свернуть' : 'Все варианты в категории';
    more.setAttribute('aria-expanded', expanded);
  }
  options.forEach((button,i) => button.onclick = () => {
    displayGroup(i);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) list.animate([{opacity: .45, transform: 'translateY(6px)'}, {opacity: 1, transform: 'none'}], {duration: 240});
    const panel = groupTitle.parentElement;
    if (list.firstElementChild.getBoundingClientRect().bottom > innerHeight) {
      panel.scrollIntoView({block: 'start', behavior: reduced ? 'instant' : 'smooth'});
    }
  });
  more.onclick = () => displayGroup(active, more.getAttribute('aria-expanded') !== 'true');

  function displayLayout(value) {
    const second = value !== '1';
    choice.querySelectorAll('button').forEach(button =>
      button.setAttribute('aria-pressed', button.dataset.layout === (second ? '2' : '1')));
    (second ? compact.querySelector('.purpose-copy') : heading).prepend(title);
    topic.hidden = original.hidden = root.querySelector(':scope > p').hidden = second;
    compact.hidden = !second;
    document.documentElement.classList.toggle('purpose-preview', second);
  }
  choice.querySelectorAll('button').forEach(button => {
    button.onclick = () => {
      const url = new URL(location.href);
      url.searchParams.set('variant', button.dataset.layout);
      history.replaceState(null, '', url);
      displayLayout(button.dataset.layout);
    };
  });
  displayGroup(0);
  displayLayout(new URLSearchParams(location.search).get('variant'));
  choice.hidden = false;
})();
