import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useBidsStore } from '../store/bidsStore';
import '../styles/my-bids.css';

export default function MyBids() {
  const { token } = useAuthStore();
  const { myBids, loading, fetchMyBids } = useBidsStore();

  useEffect(() => {
    fetchMyBids(token);
  }, [token]);

  if (loading) {
    return <div className="loading">Загрузка...</div>;
  }

  const winningBids = myBids.filter((bid) => bid.isWinning);
  const totalAmount = myBids.reduce((sum, bid) => sum + bid.amount, 0);

  return (
    <div>
      <div className="page-header">
        <h1>Мои ставки</h1>
        <p className="page-subtitle">История ваших ставок на товары</p>
      </div>

      <div className="bids-summary">
        <div className="summary-card">
          <span className="summary-value">{myBids.length}</span>
          <span className="summary-label">Всего ставок</span>
        </div>
        <div className="summary-card winning">
          <span className="summary-value">{winningBids.length}</span>
          <span className="summary-label">Лидирующих ставок</span>
        </div>
        <div className="summary-card">
          <span className="summary-value">{totalAmount.toLocaleString()} ₽</span>
          <span className="summary-label">Общая сумма</span>
        </div>
      </div>

      {myBids.length === 0 ? (
        <div className="no-bids">
          <div className="no-bids-icon">💸</div>
          <h2>Вы еще не делали ставок</h2>
          <p>Просмотрите доступные товары и сделайте первую ставку!</p>
          <Link to="/" className="btn-browse">
            Посмотреть товары
          </Link>
        </div>
      ) : (
        <div className="bids-list">
          {myBids.map((bid) => (
            <div key={bid.id} className={`bid-item ${bid.isWinning ? 'winning' : ''}`}>
              <div className="bid-item-content">
                <div className="bid-item-header">
                  <Link to={`/items/${bid.itemId}`} className="bid-item-title">
                    {bid.itemTitle}
                  </Link>
                  {bid.isWinning ? (
                    <span className="winning-badge">🏆 Лидирую</span>
                  ) : (
                    <span className="outbid-badge">Перебита</span>
                  )}
                </div>
                <div className="bid-item-meta">
                  <span>⏰ {new Date(bid.createdAt).toLocaleString('ru-RU')}</span>
                </div>
              </div>
              <div className="bid-item-amount">
                <span className="bid-amount">{bid.amount.toLocaleString()} ₽</span>
                <span className="bid-status">Моя ставка</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
