import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useItemsStore } from '../store/itemsStore';
import '../styles/items-list.css';

export default function ItemsList() {
  const { items, stats, loading, fetchItems, fetchStats } = useItemsStore();

  useEffect(() => {
    fetchItems();
    fetchStats();
  }, []);

  if (loading) {
    return <div className="loading">Загрузка...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <h1>Все товары</h1>
      </div>

      {stats && (
        <div className="stats">
          <div className="stat-item">
            <span className="stat-value">{stats.totalItems || 0}</span>
            <span className="stat-label">Товаров</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.totalBids || 0}</span>
            <span className="stat-label">Ставок</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.activeItems || 0}</span>
            <span className="stat-label">Активных</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">
              {stats.averageItemPrice ? stats.averageItemPrice.toLocaleString() : '0'} ₽
            </span>
            <span className="stat-label">Средняя цена</span>
          </div>
        </div>
      )}

      {items.length === 0 ? (
        <div className="no-items">
          <div className="no-items-icon">📦</div>
          <h2>Товаров пока нет</h2>
          <p>Станьте первым, кто разместит товар на продажу!</p>
        </div>
      ) : (
        <div className="items-grid">
          {items.map((item) => (
            <Link to={`/items/${item.id}`} key={item.id} className="item-card">
              <img
                src={item.imageUrl || 'https://via.placeholder.com/300x200/3498db/ffffff?text=No+Image'}
                alt={item.title}
                className="item-image"
              />
              <div className="item-content">
                <span className="status-badge status-active">Активно</span>
                <h3 className="item-title">{item.title}</h3>
                <p className="item-description">{item.description}</p>
                <div className="item-footer">
                  <div>
                    <div className="item-price">
                      {item.price ? item.price.toLocaleString() : '0'} ₽
                    </div>
                    {item.highestBid && (
                      <div className="bid-info">
                        Текущая ставка: {item.highestBid.toLocaleString()} ₽
                        <span className="bid-count">{item.bidCount || 0}</span>
                      </div>
                    )}
                  </div>
                  <div className="item-meta">
                    <span className="item-seller">Продавец: {item.username}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
