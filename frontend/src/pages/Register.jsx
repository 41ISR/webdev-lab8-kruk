import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import '../styles/auth.css';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuthStore();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Пароли не совпадают');
      return;
    }

    if (formData.username.length < 3) {
      setError('Имя пользователя должно быть не менее 3 символов');
      return;
    }

    if (formData.password.length < 6) {
      setError('Пароль должен быть не менее 6 символов');
      return;
    }

    try {
      await register(formData.username, formData.password, formData.email);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <div className="auth-icon">👤</div>
        <h1 className="auth-title">Регистрация</h1>
        <p className="auth-subtitle">Создайте новый аккаунт</p>
      </div>

      {error && (
        <div className="alert alert-error active">{error}</div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Имя пользователя</label>
          <input
            type="text"
            className="form-input"
            name="username"
            placeholder="Введите имя пользователя"
            minLength="3"
            value={formData.username}
            onChange={handleChange}
            required
            autoComplete="username"
          />
          <div className="form-hint">Минимум 3 символа</div>
        </div>

        <div className="form-group">
          <label className="form-label">
            Email <span className="optional">(необязательно)</span>
          </label>
          <input
            type="email"
            className="form-input"
            name="email"
            placeholder="example@email.com"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Пароль</label>
          <input
            type="password"
            className="form-input"
            name="password"
            placeholder="Введите пароль"
            minLength="6"
            value={formData.password}
            onChange={handleChange}
            required
            autoComplete="new-password"
          />
          <div className="form-hint">Минимум 6 символов</div>
        </div>

        <div className="form-group">
          <label className="form-label">Подтверждение пароля</label>
          <input
            type="password"
            className="form-input"
            name="confirmPassword"
            placeholder="Повторите пароль"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            autoComplete="new-password"
          />
        </div>

        <button type="submit" className="btn-submit">
          Зарегистрироваться
        </button>
      </form>

      <div className="auth-divider">или</div>

      <div className="auth-link">
        Уже есть аккаунт? <Link to="/login">Войти</Link>
      </div>
    </div>
  );
}
