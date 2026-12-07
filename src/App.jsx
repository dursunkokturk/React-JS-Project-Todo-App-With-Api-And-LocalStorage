import './App.css';
import { MODAL_TYPES } from './config/constants';
import useTheme from './hooks/useTheme';
import useTodos from './hooks/useTodos';
import useConfirmModal from './hooks/useConfirmModal';
import Header from './components/Header';
import NewTodoInput from './components/NewTodoInput';
import TodoList from './components/TodoList';
import Footer from './components/Footer';
import ConfirmModal from './components/ConfirmModal';

// Sadece hook'lari ve bilesenleri birlestiren ust katman
export default function App() {
  const { darkTheme, toggleTheme } = useTheme();
  const {
    todos, loading, error, filter, setFilter, activeCount,
    addTodo, toggleTodo, deleteTodo, clearCompleted,
  } = useTodos();
  const { modal, askDelete, askClearCompleted, close } = useConfirmModal();

  const handleConfirm = () => {
    if (modal.type === MODAL_TYPES.SINGLE) deleteTodo(modal.todoId);
    else if (modal.type === MODAL_TYPES.CLEAR_COMPLETED) clearCompleted();
    close();
  };

  return (
    <>
      <div className="container">
        <Header darkTheme={darkTheme} onToggleTheme={toggleTheme} />
        <main className="main">
          <NewTodoInput onAdd={addTodo} />
          <TodoList
            todos={todos}
            loading={loading}
            error={error}
            activeCount={activeCount}
            onToggle={toggleTodo}
            onDelete={askDelete}
            onClearCompleted={askClearCompleted}
          />
        </main>
        <Footer filter={filter} onFilterChange={setFilter} />
      </div>

      {modal.open && (
        <ConfirmModal type={modal.type} onConfirm={handleConfirm} onCancel={close} />
      )}
    </>
  );
}