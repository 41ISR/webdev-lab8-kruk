import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useItemsStore } from '../store/itemsStore';
import '../styles/create-item.css';

export default function CreateItem() {
  const navigate = useNavigate();
  const { token } = useAuthStore();
  const { createItem } = useItemsStore();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    imageUrl: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await createItem(
        {
          ...formData,
          price: parseFloat(formData.price),
        },
        token
      );
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Создать новый товар</h1>
      </div>

      <div className="form-container">
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">
              Название товара <span className="required">*</span>
            </label>
            <input
              type="text"
              className="form-input"
              name="title"
              placeholder="Например: iPhone 14 Pro 256GB"
              maxLength="100"
              value={formData.title}
              onChange={handleChange}
              required
            />
            <div className="char-counter">
              <span className="current">{formData.title.length}</span> / 100
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Описание <span className="required">*</span>
            </label>
            <textarea
              className="form-textarea"
              name="description"
              placeholder="Подробно опишите товар, его состояние, характеристики..."
              maxLength="1000"
              value={formData.description}
              onChange={handleChange}
              required
            />
            <div className="char-counter">
              <span className="current">{formData.description.length}</span> / 1000
            </div>
            <div className="form-hint">Чем подробнее описание, тем больше шансов продать товар</div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Начальная цена <span className="required">*</span>
            </label>
            <div className="input-group">
              <input
                type="number"
                className="form-input with-prefix"
                name="price"
                placeholder="5000"
                min="1"
                step="100"
                value={formData.price}
                onChange={handleChange}
                required
              />
              <span className="input-prefix">₽</span>
            </div>
            <div className="form-hint">Укажите минимальную цену, с которой начнутся торги</div>
          </div>

          <div className="form-group">
            <label className="form-label">URL изображения</label>
            <input
              type="url"
              className="form-input"
              name="imageUrl"
              placeholder="https://example.com/image.jpg"
              value={formData.imageUrl}
              onChange={handleChange}
            />
            <div className="form-hint">Вставьте ссылку на изображение товара (опционально)</div>
          </div>

          <div className="form-actions">
            <Link to="/" className="btn-cancel">
              Отмена
            </Link>
            <button type="submit" className="btn-submit">
              Создать товар
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
