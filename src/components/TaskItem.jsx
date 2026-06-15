import { useState } from 'react';
import { toast } from 'react-toastify';
import { useTasks } from '../hooks/useTasks';

export default function TaskItem({ task }) {
  const { updateTask, deleteTask } = useTasks();
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);

  const handleToggle = async () => {
    try {
      await updateTask(task.id, { completed: !task.completed });
      toast.success(
        `Task marked as ${task.completed ? 'incomplete' : 'complete'}`
      );
    } catch {
      toast.error('Failed to update task');
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
      toast.success('Task deleted successfully');
    }
  };

  const startEditing = () => {
    setEditValue(task.title);
    setEditing(true);
  };

  const cancelEditing = () => {
    setEditing(false);
    setEditValue(task.title);
  };

  const saveEdit = async () => {
    const trimmed = editValue.trim();
    if (!trimmed || trimmed.length > 100) return;
    try {
      await updateTask(task.id, { title: trimmed });
      setEditing(false);
      toast.success('Task updated successfully');
    } catch {
      toast.error('Failed to update task');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') saveEdit();
    if (e.key === 'Escape') cancelEditing();
  };

  const formattedDate = new Date(task.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <label className="task-checkbox-label">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggle}
        />
      </label>

      <div className="task-content">
        {editing ? (
          <input
            type="text"
            className="task-edit-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={saveEdit}
            autoFocus
          />
        ) : (
          <>
            <span className="task-title" onDoubleClick={startEditing}>
              {task.title}
            </span>
            <span className="task-date">{formattedDate}</span>
          </>
        )}
      </div>

      <div className="task-actions">
        <button
          className="btn-icon"
          onClick={startEditing}
          title="Edit task"
          aria-label="Edit"
        >
          ✏️
        </button>
        <button
          className="btn-icon btn-delete"
          onClick={handleDelete}
          title="Delete task"
          aria-label="Delete"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
