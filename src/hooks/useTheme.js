import { useEffect, useState } from 'react';
import { STORAGE_KEYS } from '../config/constants';
import { storageService } from '../services/storageService';

export default function useTheme() {
  const [darkTheme, setDarkTheme] = useState(
    () => storageService.getString(STORAGE_KEYS.THEME) === 'dark'
  );

  useEffect(() => {
    document.documentElement.setAttribute('dark-theme', darkTheme ? 'dark' : 'light');
    storageService.setString(STORAGE_KEYS.THEME, darkTheme ? 'dark' : 'light');
  }, [darkTheme]);

  const toggleTheme = () => setDarkTheme((prev) => !prev);

  return { darkTheme, toggleTheme };
}