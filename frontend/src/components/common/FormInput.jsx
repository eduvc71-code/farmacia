import React from 'react';

const FormInput = ({ label, ...props }) => (
  <label className="field">
    {label && <span>{label}</span>}
    <input {...props} />
  </label>
);

export default FormInput;
