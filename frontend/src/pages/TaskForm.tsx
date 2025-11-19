import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

export default function TaskForm() {
  const { id } = useParams<{ id: string }>();
  const editing = Boolean(id);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState<'PENDING'|'COMPLETED'>('PENDING');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!editing) return;
    (async () => {
      try {
        const res = await api.get(`/tasks/${id}`);
        const t = res.data;
        setTitle(t.title);
        setDescription(t.description || '');
        setDueDate(t.dueDate ? new Date(t.dueDate).toISOString().slice(0,16) : '');
        setStatus(t.status);
      } catch {
        setError('No se pudo cargar la tarea');
      }
    })();
  }, [editing, id]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const payload: any = { title, description, dueDate: dueDate ? new Date(dueDate).toISOString() : undefined, status };
      if (editing) {
        await api.put(`/tasks/${id}`, payload);
      } else {
        await api.post('/tasks', payload);
      }
      navigate('/tasks');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Error al guardar tarea');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">{editing ? 'Editar tarea' : 'Crear tarea'}</h2>
      {error && <div className="text-red-600 mb-3">{error}</div>}
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full p-2 border rounded" placeholder="Título" value={title} onChange={e => setTitle(e.target.value)} required />
        <textarea className="w-full p-2 border rounded" placeholder="Descripción" value={description} onChange={e => setDescription(e.target.value)} />
        <input type="datetime-local" className="w-full p-2 border rounded" value={dueDate} onChange={e => setDueDate(e.target.value)} />
        <select className="w-full p-2 border rounded" value={status} onChange={e => setStatus(e.target.value as any)}>
          <option value="PENDING">PENDIENTE</option>
          <option value="COMPLETED">COMPLETADA</option>
        </select>
        <div className="flex space-x-2">
          <button className="flex-1 bg-green-600 text-white p-2 rounded">{editing ? 'Guardar' : 'Crear'}</button>
          <button type="button" onClick={() => navigate('/tasks')} className="flex-1 border p-2 rounded">Cancelar</button>
        </div>
      </form>
    </div>
  );
}