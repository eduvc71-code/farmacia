import React from 'react';

const Select = ({ label, options = [], ...props }) => (
  <div style={{ marginBottom: '0.75rem' }}>
    {label && <label style={{ display: 'block', marginBottom: '0.25rem' }}>{label}</label>}
    <select {...props} style={{ width: '100%', padding: '0.5rem' }}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
);

export default Select;
