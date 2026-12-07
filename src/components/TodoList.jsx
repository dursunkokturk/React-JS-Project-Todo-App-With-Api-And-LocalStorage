import TodoItem from './TodoItem';

export default function TodoList({
  todos,
  loading,
  error,
  activeCount,
  onToggle,
  onDelete,
  onClearCompleted,
}) {
  return (
    <div className="todos">
      {loading && (
        <div className="todo">
          <label>Yükleniyor...</label>
        </div>
      )}

      {error && (
        <div className="todo">
          <label style={{ color: 'red' }}>{error}</label>
        </div>
      )}

      {!loading &&
        !error &&
        todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
        ))}

      {!loading && (
        <div className="todo">
          <div className="selects">
            <h6>{activeCount} items left</h6>
            <h6 style={{ cursor: 'pointer' }} onClick={onClearCompleted}>
              Clear Completed
            </h6>
          </div>
        </div>
      )}
    </div>
  );
}