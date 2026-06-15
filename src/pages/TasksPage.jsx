import { useState, useMemo } from 'react';
import { TaskProvider } from '../context/TaskContext';
import { useTasks } from '../hooks/useTasks';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import SearchBar from '../components/SearchBar';

function TasksPageContent() {
  const { tasks, loading, error, refetch } = useTasks();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTasks = useMemo(() => {
    if (!searchQuery.trim()) return tasks;
    const query = searchQuery.toLowerCase();
    return tasks.filter((t) => t.title.toLowerCase().includes(query));
  }, [tasks, searchQuery]);

  if (loading) {
    return <div className="loading">Loading tasks...</div>;
  }

  if (error) {
    return (
      <div className="error-state">
        <p>{error}</p>
        <button onClick={refetch}>Retry</button>
      </div>
    );
  }

  return (
    <div className="tasks-page">
      <h1>Todo List</h1>
      <TaskForm />
      <SearchBar value={searchQuery} onChange={setSearchQuery} />

      {tasks.length === 0 ? (
        <div className="empty-state">No tasks yet. Add one above.</div>
      ) : filteredTasks.length === 0 ? (
        <div className="empty-state">No tasks match your search.</div>
      ) : (
        <TaskList tasks={filteredTasks} />
      )}
    </div>
  );
}

export default function TasksPage() {
  return (
    <TaskProvider>
      <TasksPageContent />
    </TaskProvider>
  );
}
