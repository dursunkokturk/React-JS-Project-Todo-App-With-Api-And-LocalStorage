import { FILTERS } from '../config/constants';

// Saf (pure) is mantigi fonksiyonlari
export const createTodo = (text) => ({
  id: Date.now(), // Gecici benzersiz id
  todo: text,
  completed: false,
});

export const filterTodos = (todos, filter) => {
  if (filter === FILTERS.ACTIVE) return todos.filter((t) => !t.completed);
  if (filter === FILTERS.COMPLETED) return todos.filter((t) => t.completed);
  return todos;
};

export const countActive = (todos) => todos.filter((t) => !t.completed).length;

export const toggleTodoById = (todos, id) =>
  todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));

export const removeTodoById = (todos, id) => todos.filter((t) => t.id !== id);

export const removeCompletedTodos = (todos) => todos.filter((t) => !t.completed);