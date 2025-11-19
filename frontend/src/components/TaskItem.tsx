import type { Task } from '../types';
import { Link } from 'react-router-dom';

export default function TaskItem({ task, onDelete }: { task: Task; onDelete: (id: number) => void }) {
  const due = task.dueDate ? new Date(task.dueDate).toLocaleString() : 'Sin fecha';
  return (
    <div className="bg-white shadow-sm rounded p-4 flex justify-between items-start">
      <div>
        <div className="flex items-center space-x-2">
          <h3 className="font-semibold">{task.title}</h3>
          <span className={`text-xs px-2 py-0.5 rounded ${task.status === 'COMPLETED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
            {task.status}
          </span>
        </div>
        <p className="text-sm text-gray-600 mt-1">{task.description}</p>
        <p className="text-xs text-gray-400 mt-2">Vence: {due}</p>
      </div>
      <div className="flex flex-col items-end space-y-2">
        <Link to={`/tasks/${task.id}/edit`} className="text-sm text-blue-600">Editar</Link>
        <button onClick={() => onDelete(task.id)} className="text-sm text-red-500">Eliminar</button>
      </div>
    </div>
  );
}