const filters = document.querySelector('.filters');
const projects = document.querySelectorAll('.project');

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;

  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }

  for (const project of projects) {
    project.hidden = selected.dataset.filter !== 'all'
      && project.dataset.category !== selected.dataset.filter;
  }
});

const quote = document.querySelector('#quote');
quote.hidden = false;
quote.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(quote);
  const details = data.get('details').trim();
  const lines = [
    'Здравствуйте! Хочу обсудить мебель на заказ.',
    'Что нужно: ' + data.get('furniture') + '.',
  ];
  if (details) lines.push('Размеры и пожелания: ' + details);

  const whatsapp = new URL('https://wa.me/77780208484');
  whatsapp.searchParams.set('text', lines.join('\n'));
  window.location.assign(whatsapp.href);
});
