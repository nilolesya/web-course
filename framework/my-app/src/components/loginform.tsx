import { useAuthStore } from '../store/authstore';

const POLAROIDS = [
  { className: 'polaroid p1', src: '/images/cat1.jpg' },
  { className: 'polaroid p2', src: '/images/cat2.jpg' },
  { className: 'polaroid p3', src: '/images/cat3.jpg' },
  { className: 'polaroid p4', src: '/images/cat4.jpg' },
  { className: 'polaroid p5', src: '/images/cat5.jpg' },
  { className: 'polaroid p6', src: '/images/cat6.jpg' },
];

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

  return (
    <>
      <div className="polaroid-layer" aria-hidden="true">
        {POLAROIDS.map((item) => (
          <figure key={item.className} className={item.className}>
            <img src={item.src} alt="" />
          </figure>
        ))}
      </div>

      <section className="auth-container" aria-labelledby="form-title">
        {isAuthenticated ? (
          <div>
            <h2 id="form-title">Мяу! Добро пожаловать! 😻</h2>
            <p className="subtitle">Вход выполнен для {email}</p>
          </div>
        ) : (
          <>
            <h2 id="form-title">Войти в Кот-Аккаунт</h2>
            <p className="subtitle">Секретные мемасы ждут тебя!</p>

            <div className="social-buttons">
              <button
                type="button"
                className="social-btn"
                aria-label="Войти через Google"
              >
                <span className="provider-icon" aria-hidden="true">G</span>
                <span>Continue with Google</span>
              </button>
              <button
                type="button"
                className="social-btn"
                aria-label="Войти через Apple"
              >
                <span className="provider-icon" aria-hidden="true"></span>
                <span>Continue with Apple</span>
              </button>
            </div>

            <div className="divider">
              <span>или</span>
            </div>

            <form
              id="loginForm"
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
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  aria-required="true"
                  placeholder="Введите email (например, kot@mail.ru)"
                />
              </div>

              <div className="input-group">
                <label htmlFor="password">Пароль</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  aria-required="true"
                  placeholder="Введите пароль (мин. 6 символов)"
                />
              </div>

              <div className="form-row">
                <label className="checkbox-group" htmlFor="keep-signed-in">
                  <input
                    type="checkbox"
                    id="keep-signed-in"
                    name="keep-signed-in"
                    checked={keepSignedIn}
                    onChange={(e) => setKeepSignedIn(e.target.checked)}
                  />
                  <span>Оставаться в системе</span>
                </label>
                <a href="#" className="forgot-password">
                  Забыли пароль?
                </a>
              </div>

              <button type="submit" className="submit-btn">
                Войти 🐾
              </button>
              <p className="hint">Вход


для котиков и их хозяев</p>

              <div id="message" className="message" aria-live="polite">
                {error && <span style={{ color: '#c92a2a' }}>{error}</span>}
              </div>
            </form>
          </>
        )}
      </section>
    </>
  );
};