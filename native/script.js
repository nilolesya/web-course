// Именованная функция для обработки формы
function handleFormSubmit(event) {
    event.preventDefault(); // Останавливаем отправку формы

    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const messageDiv = document.getElementById('message');
    const form = document.getElementById('loginForm');

    // Проверка правильности (захардкожено для теста)
    if (email.value === 'admin@mail.ru' && password.value === '123456') {
        messageDiv.textContent = 'Успешный вход!';
        messageDiv.style.color = 'green';
        
        // Сохранение данных (выбор обосновываем в README)
        localStorage.setItem('savedEmail', email.value);
    } else {
        messageDiv.textContent = 'Неверный логин или пароль';
        messageDiv.style.color = 'red';
        
        // Добавляем анимацию дрожания
        form.classList.add('shake');
        
        // Убираем анимацию через 400мс, чтобы ее можно было вызвать снова
        setTimeout(() => {
            form.classList.remove('shake');
        }, 400);
    }
}

// Стрелочная функция для добавления обработчика событий
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    form.addEventListener('submit', handleFormSubmit);
});