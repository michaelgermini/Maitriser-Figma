import React from 'react';
import './Button.css';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  onClick,
  type = 'button',
  href,
  ...props
}) => {
  const baseClass = 'btn';
  const variantClass = `btn--${variant}`;
  const sizeClass = `btn--${size}`;
  const iconClass = icon ? `btn--icon` : '';
  const loadingClass = loading ? 'btn--loading' : '';
  const disabledClass = disabled ? 'btn--disabled' : '';

  const classes = [
    baseClass,
    variantClass,
    sizeClass,
    iconClass,
    loadingClass,
    disabledClass
  ].filter(Boolean).join(' ');

  const iconElement = icon && (
    <span className={`btn__icon btn__icon--${iconPosition}`}>
      {icon}
    </span>
  );

  const content = (
    <>
      {icon && iconPosition === 'left' && iconElement}
      {children}
      {icon && iconPosition === 'right' && iconElement}
    </>
  );

  if (href && !disabled) {
    return (
      <a
        href={href}
        className={classes}
        onClick={disabled ? undefined : onClick}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={disabled ? undefined : onClick}
      disabled={disabled || loading}
      {...props}
    >
      {content}
    </button>
  );
};

// Exemple d'utilisation
export const ButtonExample = () => {
  const handleClick = () => {
    console.log('Button clicked!');
  };

  return (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Button variant="primary" onClick={handleClick}>
        Primary Button
      </Button>

      <Button variant="secondary" onClick={handleClick}>
        Secondary
      </Button>

      <Button variant="tertiary" size="sm" onClick={handleClick}>
        Small
      </Button>

      <Button variant="primary" size="lg" onClick={handleClick}>
        Large Button
      </Button>

      <Button
        variant="primary"
        icon={<span>🚀</span>}
        onClick={handleClick}
      >
        With Icon
      </Button>

      <Button variant="secondary" loading onClick={handleClick}>
        Loading
      </Button>

      <Button variant="primary" disabled onClick={handleClick}>
        Disabled
      </Button>
    </div>
  );
};

export default Button;
