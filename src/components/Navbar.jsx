import { useUser } from '../hooks/useUser';

export function Navbar() {
  const { user, isAuthenticated } = useUser();

  return (
    <nav className="navbar">
      <span className="navbar-brand">ContextApp</span>
      <span className="navbar-status">
        {isAuthenticated ? `Bienvenido, ${user.name.split(' ')[0]}` : 'No has iniciado sesión'}
      </span>
    </nav>
  );
}
