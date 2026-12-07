import { STORAGE_KEYS } from '../config/constants';
import { storageService } from '../services/storageService';
import { todoApiService } from '../services/todoApiService';

const getUserTodos = () => storageService.getJSON(STORAGE_KEYS.USER_TODOS, []);
const saveUserTodos = (todos) => storageService.setJSON(STORAGE_KEYS.USER_TODOS, todos);

// API + localStorage verisini tek noktadan yoneten veri katmani
export const todoRepository = {
  // Once kullanici todo'lari, sonra API'den gelenler
  async getAll() {
    const apiTodos = await todoApiService.fetchTodos();
    return [...getUserTodos(), ...apiTodos];
  },

  addUserTodo(todo) {
    saveUserTodos([todo, ...getUserTodos()]);
  },

  toggleUserTodo(id) {
    saveUserTodos(
      getUserTodos().map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  },

  removeUserTodo(id) {
    saveUserTodos(getUserTodos().filter((t) => t.id !== id));
  },

  removeCompletedUserTodos() {
    saveUserTodos(getUserTodos().filter((t) => !t.completed));
  },
};