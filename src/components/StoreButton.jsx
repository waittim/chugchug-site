import React from 'react';
import AppleLogo from './AppleLogo.jsx';
import { usePressHandlers } from '../hooks/usePressHandlers.js';
import { APP_STORE_URL } from '../utils/inAppBrowser.js';

const StoreButton = ({ label, lead, onClick, className = '' }) => {
  const { isPressed, pressProps } = usePressHandlers();
  return (
    <a
      href={APP_STORE_URL}
      className={`store-button ${isPressed ? 'is-pressed' : ''} ${className}`.trim()}
      aria-label={label}
      onClick={onClick}
      {...pressProps}
    >
      <AppleLogo size={24} />
      <span>
        <small>{lead}</small>
        App Store
      </span>
    </a>
  );
};

export default StoreButton;
