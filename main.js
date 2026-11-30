const whatsapp = ''; // Introduzir o número oficial com indicativo, só algarismos.
const category = document.querySelector('#servico');
const requested = new URLSearchParams(location.search).get('servico');
if (category && Array.from(category.options).some(option => option.value === requested)) category.value = requested;
const form = document.querySelector('form');
form?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const message = `Olá, sou ${data.get('nome')}. Gostaria de pedir um orçamento para ${data.get('servico')} em ${data.get('local')}.\n\nDetalhes do projeto: ${data.get('detalhes')}`;
  if (whatsapp) {
    location.href = 'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(message);
    return;
  }
  document.querySelector('#resultado').textContent = 'Pré-visualização da mensagem. O WhatsApp será ativado com o contacto oficial.\n\n' + message;
});
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelectorAll('[data-category]').forEach(card => {
    card.hidden = button.dataset.filter !== 'todos' && card.dataset.category !== button.dataset.filter;
  });
}));
