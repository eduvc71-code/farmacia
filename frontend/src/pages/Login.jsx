import React, { useState } from 'react';
import Button from '../components/common/Button';
import FormInput from '../components/common/FormInput';
import { login } from '../services/authService';

const Login = ({ onLogin }) => {
  const [identifier, setIdentifier] = useState('admin@farmacia.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await login({ identifier, password });
      onLogin(user);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-panel">
        <div>
          <p className="eyebrow">Farmacia Sistema</p>
          <h1>Ingreso</h1>
          <p className="muted">Accede al panel operativo de inventario y ventas.</p>
        </div>

        <form onSubmit={handleSubmit} className="stack">
          <FormInput
            label="Correo o usuario"
            value={identifier}
            onChange={(event) => setIdentifier(event.target.value)}
            autoComplete="username"
            required
          />
          <FormInput
            label="Contrasena"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />

          {error && <div className="alert error">{error}</div>}

          <Button type="submit" disabled={loading}>
            {loading ? 'Ingresando...' : 'Ingresar'}
          </Button>
        </form>
      </section>
    </main>
  );
};

export default Login;
