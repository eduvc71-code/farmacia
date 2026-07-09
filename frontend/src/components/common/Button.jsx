import React from 'react';

const Button = ({ children, className = '', ...props }) => (
  <button {...props} className={`primary-button ${className}`.trim()}>
    {children}
  </button>
);

export default Button;
