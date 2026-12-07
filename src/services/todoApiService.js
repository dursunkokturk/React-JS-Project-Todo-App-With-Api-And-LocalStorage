import { API_URL, API_LIMIT } from '../config/constants';

// Sadece HTTP istegi atan katman
export const todoApiService = {
  async fetchTodos() {
    const response = await fetch(`${API_URL}?limit=${API_LIMIT}`);

    if (!response.ok) {
      throw new Error(`Hata:${response.status}`);
    }

    const data = await response.json();
    return data.todos;
  },
};