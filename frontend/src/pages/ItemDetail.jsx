import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useBidsStore } from '../store/bidsStore';
import { useItemsStore } from '../store/itemsStore';
import '../styles/item-detail.css';

const API_BASE = 'https://kitek.ktkv.dev/marketplace';

export default function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user, token } = useAuthStore();
  const { bids, fetchItemBids, createBid } = useBidsStore();
  const { deleteItem } = useItemsStore();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bidAmount, setBidAmount] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/items`);
        const items = await response.json();
        const foundItem = items.find((i) => i.id === parseInt(id));
        setItem(foundItem);
        setLoading(false);
      } catch (err) {
        setError('Ошибка загрузки товара');
        setLoading(false);
      }
    };

    fetchItem();
    fetchItemBids(id);
  }, [id]);

  const handleBidSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await createBid(id, parseFloat(bidAmount), token);
      setBidAmount('');
      fetchItemBids(id);
      window.location.reload();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Вы уверены, что хотите удалить этот товар?')) return;

    try {
      await deleteItem(id, token);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div className="loading">Загрузка...</div>;
  if (!item) return <div className="error">Товар не найден</div>;

  const isOwner = user?.id === item.userId;
  const minBid = item.highestBid ? item.highestBid + 1 : item.price + 1;

  return (
    <div>
      <Link to="/" className="back-link">
        ← Вернуться к списку товаров
      </Link>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="item-detail">
        <div className="item-header">
          <div>
            <img
              src={item.imageUrl || 'https://via.placeholder.com/600x400/3498db/ffffff?text=No+Image'}
              alt={item.title}
              className="item-image-large"
            />
          </div>

          <div className="item-info">
            <span className="item-status">Активно</span>

            <h1 className="item-title-large">{item.title}</h1>

            <div className="item-seller-info">
              <div className="seller-avatar">{item.username.substring(0, 2).toUpperCase()}</div>
              <div className="seller-details">
                <div className="seller-name">{item.username}</div>
                <div className="seller-date">
                  Опубликовано: {new Date(item.createdAt).toLocaleDateString('ru-RU')}
                </div>
              </div>
            </div>

            <div className="item-description-full">{item.description}</div>

            <div className="price-section">
              <div className="starting-price">Начальная цена:</div>
              <div className="current-price">{item.price.toLocaleString()} ₽</div>
              {item.highestBid && (
                <div className="highest-bid">Текущая ставка: {item.highestBid.toLocaleString()} ₽</div>
              )}

              {isAuthenticated && !isOwner && (
                <form className="bid-form" onSubmit={handleBidSubmit}>
                  <input
                    type="number"
                    className="bid-input"
                    placeholder={`Введите вашу ставку (мин. ${minBid.toLocaleString()} ₽)`}
                    min={minBid}
                    step="100"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn-bid">
                    Сделать ставку
                  </button>
                </form>
              )}

              {isOwner && (
                <button className="btn-delete" onClick={handleDelete}>
                  Удалить товар
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="bids-section">
          <div className="bids-header">
            <h2 className="bids-title">История ставок</h2>
            <span className="bids-count">{bids.length}</span>
          </div>

          {bids.length === 0 ? (
            <div className="no-bids">
              <p>Ставок пока нет. Станьте первым!</p>
            </div>
          ) : (
            <div className="bids-list">
              {bids.map((bid, index) => (
                <div key={bid.id} className={`bid-item ${index === 0 ? 'highest-bid-item' : ''}`}>
                  <div className="bid-user">
                    <div className="bid-avatar">{bid.username.substring(0, 2).toUpperCase()}</div>
                    <div className="bid-details">
                      <span className="bid-username">{bid.username}</span>
                      <span className="bid-time">
                        {new Date(bid.createdAt).toLocaleString('ru-RU')}
                      </span>
                    </div>
                    {index === 0 && <span className="highest-badge">🏆 Лидирует</span>}
                  </div>
                  <div className="bid-amount">{bid.amount.toLocaleString()} ₽</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
