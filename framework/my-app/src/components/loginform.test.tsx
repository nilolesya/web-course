import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginForm } from './loginform';
import { describe, it, expect, beforeEach } from 'vitest';
import { useAuthStore } from '../store/authstore'; // Импортируем стор

describe('LoginForm', () => {
  // Очищаем состояние перед каждым тестом, чтобы они не влияли друг на друга
  beforeEach(() => {
    useAuthStore.setState({
      email: '',
      password: '',
      keepSignedIn: false,
      isAuthenticated: false,
      error: null,
    });
  });

  it('должен отображать поля ввода и кнопку', () => {
    render(<LoginForm />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/пароль/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /sign in/i })
    ).toBeInTheDocument();
  });

  it('должен показывать ошибку при неверном вводе', async () => {
    render(<LoginForm />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText(/email/i), 'wrong@mail.ru');
    await user.type(screen.getByLabelText(/пароль/i), '123');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(screen.getByText(/неверный логин или пароль/i)).toBeInTheDocument();
  });

  it('должен успешно входить с правильными данными', async () => {
    render(<LoginForm />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText(/email/i), 'admin@mail.ru');
    await user.type(screen.getByLabelText(/пароль/i), '123456');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(screen.getByText(/вы успешно вошли/i)).toBeInTheDocument();
  });
});
