import { useUser } from '../hooks/useUser';

const roleContent = {
  admin: {
    title: 'Panel de Administración',
    items: ['Gestión de usuarios', 'Configuración del sistema', 'Ver reportes globales'],
  },
  student: {
    title: 'Panel del Estudiante',
    items: ['Ver cursos', 'Mis calificaciones', 'Entregar tareas'],
  },
  guest: {
    title: 'Vista de Invitado',
    items: ['Explorar contenido público', 'Registrarse para más acceso'],
  },
};

export function RoleContent() {
  const { user, isAuthenticated } = useUser();

  if (!isAuthenticated) return null;

  const content = roleContent[user.role];

  return (
    <div className="role-content">
      <h3>{content.title}</h3>
      <ul>
        {content.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
