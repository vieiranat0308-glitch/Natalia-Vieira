// Vie Company: script compartilhado (menu mobile + formulário de contato)

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const especialidade = document.getElementById('especialidade').value.trim();
    const whatsapp = document.getElementById('whatsapp').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    let text = `Olá, Vie! Meu nome é ${nome}.`;
    if (especialidade) text += ` Sou ${especialidade}.`;
    if (mensagem) text += ` ${mensagem}`;
    text += ` Meu WhatsApp para contato: ${whatsapp}.`;
    window.open(`https://wa.me/5521990338504?text=${encodeURIComponent(text)}`, '_blank');
  });
}

// Planilha de inscrições da Aula Planejamento 2027 (Google Apps Script Web App).
// Troque pela URL real assim que o deploy do Apps Script estiver pronto.
const PLANEJAMENTO_SHEET_URL = 'COLE_AQUI_A_URL_DO_APPS_SCRIPT';

const planejamentoForm = document.getElementById('planejamentoForm');
if (planejamentoForm) {
  planejamentoForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const nome = document.getElementById('nomeEvento').value.trim();
    const whatsapp = document.getElementById('whatsappEvento').value.trim();
    const area = document.getElementById('areaEvento').value;

    if (PLANEJAMENTO_SHEET_URL.startsWith('http')) {
      fetch(PLANEJAMENTO_SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({ nome, whatsapp, area }),
      }).catch(() => {});
    }

    const text = `Olá, Vie! Quero garantir minha vaga na Aula de Planejamento 2027. Nome: ${nome}. Área de atuação: ${area}. Meu WhatsApp: ${whatsapp}.`;
    window.open(`https://wa.me/5521990338504?text=${encodeURIComponent(text)}`, '_blank');
  });
}
