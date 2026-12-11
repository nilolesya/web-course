import { Header } from './components/header';
import { Footer } from './components/footer';
import { LoginForm } from './components/loginform';
import './App.css'; // Убедитесь, что этот файл существует

function App() {
  return (
    <div
      className="app-wrapper"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <Header />
      <main className="main-content">
        <LoginForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
