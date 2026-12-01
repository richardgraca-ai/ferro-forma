const whatsapp = ''; // Introduzir o número oficial com indicativo, só algarismos.
const email = ''; // Endereço oficial para orçamentos.
const category = document.querySelector('#servico');
const requested = new URLSearchParams(location.search).get('servico');
if (category && Array.from(category.options).some(option => option.value === requested)) category.value = requested;
const form = document.querySelector('main form');
const reference = new URLSearchParams(location.search).get('ref') ?? '';
if (form && /^(PT-(0[1-9]|1[0-5])|DC-(0[1-9]|10)|IN-(0[1-9]|1[0-9]|20))$/.test(reference)) {
  form.elements.detalhes.value = 'Referência do modelo: ' + reference + '\n\n';
}
form?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const message = `Olá, sou ${data.get('nome')}. Gostaria de pedir um orçamento para ${data.get('servico')} em ${data.get('local')}.\n\nDetalhes do projeto: ${data.get('detalhes')}`;
  const channel = event.submitter?.value ?? 'whatsapp';
  if (channel === 'email' && email) {
    location.href = 'mailto:' + email + '?subject=' + encodeURIComponent('Pedido de orçamento | Ferro & Forma')
      + '&body=' + encodeURIComponent(message);
    return;
  }
  if (channel === 'whatsapp' && whatsapp) {
    location.href = 'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(message);
    return;
  }
  const destination = channel === 'email' ? 'e-mail' : 'WhatsApp';
  document.querySelector('#resultado').textContent =
    'Pré-visualização para ' + destination + '. O contacto oficial ainda está por configurar.\n\n' + message;
});
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelectorAll('[data-category]').forEach(card => {
    const wasHidden = card.hidden;
    card.hidden = button.dataset.filter !== 'todos' && card.dataset.category !== button.dataset.filter;
    if (wasHidden && !card.hidden && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      card.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], {
        duration: 240,
        easing: 'ease-out',
      });
    }
  });
}));

const socialPreview = document.querySelector('#social-preview');
document.querySelectorAll('[data-social]').forEach(link => {
  link.addEventListener('click', event => {
    if (!socialPreview?.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    socialPreview.querySelector('#social-title').textContent = link.dataset.social;
    socialPreview.querySelector('#social-platform').href = link.href;
    socialPreview.showModal();
  });
});
