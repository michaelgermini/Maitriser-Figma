import React from 'react';
import './Card.css';

const Card = ({
  children,
  variant = 'default',
  size = 'md',
  hover = true,
  className = '',
  onClick,
  ...props
}) => {
  const baseClass = 'card';
  const variantClass = `card--${variant}`;
  const sizeClass = `card--${size}`;
  const hoverClass = hover ? 'card--hover' : '';
  const clickableClass = onClick ? 'card--clickable' : '';

  const classes = [
    baseClass,
    variantClass,
    sizeClass,
    hoverClass,
    clickableClass,
    className
  ].filter(Boolean).join(' ');

  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    }
  };

  const handleKeyDown = (e) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick(e);
    }
  };

  if (onClick) {
    return (
      <div
        className={classes}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="button"
        {...props}
      >
        {children}
      </div>
    );
  }

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

// Composants spécialisés
export const ProductCard = ({
  image,
  brand,
  name,
  price,
  rating,
  reviews,
  badge,
  onClick
}) => (
  <Card variant="product" onClick={onClick}>
    {badge && (
      <div className={`card__badge ${badge.type ? `card__badge--${badge.type}` : ''}`}>
        {badge.text}
      </div>
    )}
    <img src={image} alt={name} className="product-card__image" />
    <div className="product-card__info">
      {brand && <div className="product-card__brand">{brand}</div>}
      <h3 className="product-card__name">{name}</h3>
      <div className="product-card__price">${price}</div>
      {rating && (
        <div className="product-card__rating">
          <div className="product-card__stars">
            {'★'.repeat(Math.floor(rating))}
            {'☆'.repeat(5 - Math.floor(rating))}
          </div>
          <span className="product-card__reviews">({reviews})</span>
        </div>
      )}
    </div>
  </Card>
);

export const ArticleCard = ({
  image,
  category,
  title,
  excerpt,
  author,
  avatar,
  date,
  readTime,
  onClick
}) => (
  <Card variant="article" onClick={onClick}>
    {image && <img src={image} alt={title} className="article-card__image" />}
    <div className="article-card__content">
      {category && <div className="article-card__category">{category}</div>}
      <h3 className="article-card__title">{title}</h3>
      {excerpt && <p className="article-card__excerpt">{excerpt}</p>}
      <div className="article-card__meta">
        {author && (
          <div className="article-card__author">
            {avatar && <img src={avatar} alt={author} className="article-card__avatar" />}
            <span>{author}</span>
          </div>
        )}
        <span>{date}</span>
        {readTime && <span>• {readTime} min read</span>}
      </div>
    </div>
  </Card>
);

export const KPICard = ({
  title,
  value,
  change,
  changeType = 'positive',
  icon,
  trend
}) => (
  <Card variant="kpi">
    <div className="card__header">
      <div className="kpi-card__header">
        <h3 className="kpi-card__title">{title}</h3>
        {icon && <div className="kpi-card__icon">{icon}</div>}
      </div>
    </div>
    <div className="card__body">
      <div className="kpi-card__value">{value}</div>
      {change && (
        <div className={`kpi-card__change kpi-card__change--${changeType}`}>
          {changeType === 'positive' ? '↗' : '↘'} {change}
        </div>
      )}
      {trend && <div className="kpi-card__trend">{trend}</div>}
    </div>
  </Card>
);

// Exemple d'utilisation
export const CardExample = () => {
  const products = [
    {
      id: 1,
      image: '/api/placeholder/300/200',
      brand: 'Apple',
      name: 'iPhone 15 Pro',
      price: '999',
      rating: 4.8,
      reviews: 1247,
      badge: { text: 'New', type: 'info' }
    },
    {
      id: 2,
      image: '/api/placeholder/300/200',
      brand: 'Samsung',
      name: 'Galaxy S24',
      price: '899',
      rating: 4.6,
      reviews: 892
    }
  ];

  const articles = [
    {
      id: 1,
      image: '/api/placeholder/300/160',
      category: 'Technology',
      title: 'The Future of Web Design',
      excerpt: 'Exploring the latest trends and technologies shaping the web design landscape...',
      author: 'Sarah Chen',
      avatar: '/api/placeholder/24/24',
      date: 'Oct 15, 2025',
      readTime: '5'
    }
  ];

  const kpis = [
    {
      id: 1,
      title: 'Total Revenue',
      value: '$45,231.89',
      change: '+20.1%',
      changeType: 'positive',
      icon: '💰'
    },
    {
      id: 2,
      title: 'Active Users',
      value: '2,350',
      change: '+180.1%',
      changeType: 'positive',
      icon: '👥'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* KPI Cards */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        {kpis.map(kpi => (
          <KPICard key={kpi.id} {...kpi} />
        ))}
      </div>

      {/* Product Cards */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        {products.map(product => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>

      {/* Article Cards */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        {articles.map(article => (
          <ArticleCard key={article.id} {...article} />
        ))}
      </div>
    </div>
  );
};

export default Card;
