const VALID_EMAIL = 'kot@mail.ru';
const VALID_PASS = '123456';

function handleLoginSubmit(event) {
  event.preventDefault();

  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const keepSignedIn = document.getElementById('keep-signed-in');
  const messageEl = document.getElementById('message');
  const container = document.querySelector('.auth-container');

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email.includes('@') || password.length < 6) {
    showError(messageEl, container, 'Проверь email и пароль (минимум 6 символов) 😿');
    return;
  }

  if (email === VALID_EMAIL && password === VALID_PASS) {
    messageEl.textContent = 'Мяу! Добро пожаловать в Кот-Аккаунт 😻';
    messageEl.style.color = '#2b8a3e';

    if (keepSignedIn.checked) {
      localStorage.setItem('catUserEmail', email);
    } else {
      sessionStorage.setItem('catUserEmail', email);
    }
    spawnPaws(12);
  } else {
    showError(messageEl, container, 'Неверный логин или пароль! Кот не пускает 😾');
  }
}

function showError(messageEl, container, text) {
  messageEl.textContent = text;
  messageEl.style.color = '#c92a2a';
  container.classList.remove('shake');
  void container.offsetWidth;
  container.classList.add('shake');
}

const spawnPaws = (count = 15) => {
  const icons = ['🐾', '🐱', '🐟', '🧶'];
  for (let i = 0; i < count; i += 1) {
    const paw = document.createElement('span');
    paw.className = 'falling-paw';
    paw.textContent = icons[Math.floor(Math.random() * icons.length)];
    paw.style.left = `${Math.random() * 95}vw`;
    paw.style.animationDelay = `${Math.random() * 0.6}s`;
    document.body.appendChild(paw);

    setTimeout(() => paw.remove(), 3500);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const savedEmail = localStorage.getItem('catUserEmail');
  if (savedEmail) {
    document.getElementById('email').value = savedEmail;
  }

  document.getElementById('loginForm').addEventListener('submit', handleLoginSubmit);
  document.getElementById('site-title').addEventListener('click', () => spawnPaws(18));
  document.querySelectorAll('.polaroid').forEach((card) => {
    card.addEventListener('click', () => spawnPaws(6));
  });
});