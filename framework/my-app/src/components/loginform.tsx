import { useAuthStore } from '../store/authstore';

export const LoginForm = () => {
  const {
    email,
    password,
    keepSignedIn,
    error,
    isAuthenticated,
    setEmail,
    setPassword,
    setKeepSignedIn,
    login,
  } = useAuthStore();

  if (isAuthenticated) {
    return (
      <div className="auth-container">
        <h2>Вы успешно вошли!</h2>
        <p>Добро пожаловать, {email}</p>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <h2>Sign in</h2>

      <div className="social-buttons">
        <button
          type="button"
          className="social-btn"
          aria-label="Войти через Google"
        >
          Continue with Google
        </button>
        <button
          type="button"
          className="social-btn"
          aria-label="Войти через Apple"
        >
          Continue with Apple
        </button>
      </div>

      <div className="divider">или</div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          login();
        }}
      >
        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Введите email"
          />
        </div>

        <div className="input-group">
          <label htmlFor="password">Пароль</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            placeholder="Введите пароль"
          />
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            id="keep-signed-in"
            checked={keepSignedIn}
            onChange={(e) => setKeepSignedIn(e.target.checked)}
          />
          <label htmlFor="keep-signed-in">Keep me signed in</label>
        </div>

        <a href="#" className="forgot-password">
          Forgot password?
        </a>

        <button type="submit" className="submit-btn">
          Sign in
        </button>

        {error && (
          <div
            className="message"
            style={{ color: 'red', marginTop: '10px', textAlign: 'center' }}
          >
            {error}
          </div>
        )}
      </form>
    </div>
  );
};
