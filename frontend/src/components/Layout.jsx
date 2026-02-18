import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import '../styles/layout.css';

export default function Layout() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app">
      <header>
        <nav>
          <Link to="/" className="logo">
            🛒 Маркетплейс
          </Link>

          {isAuthenticated ? (
            <ul className="nav-links">
              <li>
                <Link to="/">Товары</Link>
              </li>
              <li>
                <Link to="/my-bids">Мои ставки</Link>
              </li>
              <li>
                <Link to="/create-item" className="btn-primary">
                  + Создать товар
                </Link>
              </li>
              <li className="user-info">
                <span className="username">{user?.username}</span>
                <button className="btn-logout" onClick={handleLogout}>
                  Выйти
                </button>
              </li>
            </ul>
          ) : (
            <ul className="nav-links">
              <li>
                <Link to="/">Товары</Link>
              </li>
              <li>
                <Link to="/login">Войти</Link>
              </li>
              <li>
                <Link to="/register" className="btn-primary">
                  Регистрация
                </Link>
              </li>
            </ul>
          )}
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>&copy; 2025 Маркетплейс. Все права защищены.</p>
      </footer>
    </div>
  );
}
