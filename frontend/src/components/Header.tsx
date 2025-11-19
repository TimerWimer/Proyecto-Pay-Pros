import { Link, useNavigate } from 'react-router-dom';
import { getToken, logout } from '../services/auth';

export default function Header() {
  const navigate = useNavigate();
  const token = getToken();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white shadow">
      <div className="max-w-3xl mx-auto p-4 flex items-center justify-between">
        <Link to="/" className="font-bold text-lg">To-Do List</Link>
        <nav>
          {token ? (
            <div className="flex items-center space-x-3">
              <Link to="/tasks" className="text-sm text-gray-600">Mis tareas</Link>
              <button onClick={handleLogout} className="text-sm text-red-500">Cerrar sesión</button>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link to="/login" className="text-sm text-gray-600">Ingresar</Link>
              <Link to="/register" className="text-sm text-blue-600">Registrarse</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}