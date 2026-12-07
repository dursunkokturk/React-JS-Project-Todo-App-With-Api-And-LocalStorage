import { useEffect, useMemo, useState } from 'react';
import { FILTERS } from '../config/constants';
import { todoRepository } from '../repositories/todoRepository';
import {
  countActive,
  createTodo,
  filterTodos,
  removeCompletedTodos,
  removeTodoById,
  toggleTodoById,
} from '../utils/todoUtils';

export default function useTodos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState(FILTERS.ALL);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        setTodos(await todoRepository.getAll());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const addTodo = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return false;

    const newTodo = createTodo(trimmed);
    setTodos((prev) => [newTodo, ...prev]);
    todoRepository.addUserTodo(newTodo);
    return true;
  };

  const toggleTodo = (id) => {
    setTodos((prev) => toggleTodoById(prev, id));
    todoRepository.toggleUserTodo(id);
  };

  const deleteTodo = (id) => {
    setTodos((prev) => removeTodoById(prev, id));
    todoRepository.removeUserTodo(id);
  };

  const clearCompleted = () => {
    setTodos((prev) => removeCompletedTodos(prev));
    todoRepository.removeCompletedUserTodos();
  };

  const visibleTodos = useMemo(() => filterTodos(todos, filter), [todos, filter]);
  const activeCount = useMemo(() => countActive(todos), [todos]);

  return {
    todos: visibleTodos,
    loading,
    error,
    filter,
    setFilter,
    activeCount,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
  };
}