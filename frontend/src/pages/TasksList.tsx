import { useEffect, useState } from 'react';
import api from '../services/api';
import type { Task } from '../types';
import TaskItem from '../components/TaskItem';
import { Link } from 'react-router-dom';

export default function TasksList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err: any) {
      setError('Error al cargar tareas');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Confirmar eliminación')) return;
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((t) => t.filter((x) => x.id !== id));
    } catch {
      alert('Error al eliminar');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Mis tareas</h2>
        <Link to="/tasks/new" className="bg-blue-600 text-white px-3 py-1 rounded">Nueva tarea</Link>
      </div>

      {loading && <p>Cargando...</p>}
      {error && <p className="text-red-600">{error}</p>}

      <div className="space-y-3">
        {tasks.length === 0 && !loading ? (
          <p className="text-gray-600">No hay tareas. Creá una nueva.</p>
        ) : (
          tasks.map((task) => <TaskItem key={task.id} task={task} onDelete={handleDelete} />)
        )}
      </div>
    </div>
  );
}