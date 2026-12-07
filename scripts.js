document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. ANIMAÇÕES AO DESLIZAR PELA TELA (SCROLL)
  // ==========================================
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('ativo');
      }
    });
  }, {
    threshold: 0.12
  });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // ==========================================
  // 2. FORMULÁRIO DE CONVERSÃO DA PÁGINA
  // ==========================================
  const leadForm = document.getElementById('lead-form');
  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Cadastro recebido com sucesso! Em breve entraremos em contato.');
      leadForm.reset();
    });
  }

  // ==========================================
  // 3. CHATBOT INTERATIVO (GATINHO IA)
  // ==========================================
  const chatToggle = document.getElementById('chat-toggle');
  const chatWindow = document.getElementById('chat-window');
  const closeChat = document.getElementById('close-chat');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const chatMessages = document.getElementById('chat-messages');

  if (chatToggle && chatWindow) {
    chatToggle.addEventListener('click', () => {
      chatWindow.classList.toggle('hidden');
      if (!chatWindow.classList.contains('hidden')) {
        chatInput.focus();
      }
    });
  }

  if (closeChat && chatWindow) {
    closeChat.addEventListener('click', () => {
      chatWindow.classList.add('hidden');
    });
  }

  function addMessage(text, sender) {
    const div = document.createElement('div');
    div.classList.add('message', sender);
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return div;
  }

  function gerarRespostaBot(pergunta) {
    const texto = pergunta.toLowerCase();
    if (texto.includes('oi') || texto.includes('olá') || texto.includes('ola')) {
      return 'Olá! Que bom ver você por aqui. Quer saber mais sobre como funciona ou sobre valores?';
    }
    if (texto.includes('preço') || texto.includes('valor') || texto.includes('custa')) {
      return 'Você pode garantir sua vaga preenchendo seu nome e e-mail no formulário aqui da página para receber as condições!';
    }
    if (texto.includes('como funciona') || texto.includes('detalhes')) {
      return 'Nossa solução foi criada para ser direta ao ponto e gerar resultados rápidos. Role até a seção de Benefícios para ver os detalhes.';
    }
    return 'Entendi! Para um atendimento completo, deixe seu melhor e-mail no formulário da página que nossa equipe fala com você.';
  }

  if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const userText = chatInput.value.trim();
      if (!userText) return;

      addMessage(userText, 'user');
      chatInput.value = '';

      const loadingMsg = addMessage('Digitando...', 'bot');

      setTimeout(() => {
        loadingMsg.textContent = gerarRespostaBot(userText);
      }, 600);
    });
  }
});