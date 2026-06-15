import { mockTasks } from '../data/mockTasks';

let tasks = [...mockTasks];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getTasks() {
  await delay(500);
  return [...tasks];
}

export async function createTask(title) {
  await delay(300);
  const newTask = {
    id: Date.now(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  };
  tasks.unshift(newTask);
  return newTask;
}

export async function updateTask(id, updates) {
  await delay(300);
  tasks = tasks.map((t) => (t.id === id ? { ...t, ...updates } : t));
  return tasks.find((t) => t.id === id);
}

export async function deleteTask(id) {
  await delay(200);
  tasks = tasks.filter((t) => t.id !== id);
}
