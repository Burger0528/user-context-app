import { useState } from 'react';
import { useUser } from '../hooks/useUser';

const USERS = [
  { name: 'Ana Pérez', email: 'ana@example.com', role: 'student' },
  { name: 'Carlos Admin', email: 'carlos@example.com', role: 'admin' },
  { name: 'Invitado Demo', email: 'guest@example.com', role: 'guest' },
];

export function LoginButton() {
  const { login, isLoading, isAuthenticated } = useUser();
  const [selected, setSelected] = useState(0);

  if (isAuthenticated) return null;

  return (
    <div className="login-panel">
      <p className="login-label">Selecciona un usuario de prueba:</p>
      <div className="role-selector">
        {USERS.map((u, i) => (
          <button
            key={u.email}
            className={`role-btn ${selected === i ? 'active' : ''}`}
            onClick={() => setSelected(i)}
          >
            <span className={`role-badge role-${u.role}`}>{u.role}</span>
            {u.name}
          </button>
        ))}
      </div>
      <button
        className="btn-primary"
        onClick={() => login(USERS[selected])}
        disabled={isLoading}
      >
        {isLoading ? 'Iniciando sesión...' : 'Iniciar sesión'}
      </button>
    </div>
  );
}
