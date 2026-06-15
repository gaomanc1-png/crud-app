import { Routes, Route } from 'react-router-dom';
import TasksPage from './pages/TasksPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<TasksPage />} />
    </Routes>
  );
}
