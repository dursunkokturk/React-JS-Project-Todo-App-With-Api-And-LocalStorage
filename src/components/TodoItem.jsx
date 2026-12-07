import Check from '../assets/img/check.png';
import TodoDelete from '../assets/img/icon-todo-delete.png';

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="todo">
      <div className="checkbox-wrapper">
        <input
          type="checkbox"
          id={`todo-${todo.id}`}
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          name="todo"
          value="todo"
        />
        {todo.completed && <img src={Check} className="check-icon" alt="" />}
      </div>
      <label
        htmlFor={`todo-${todo.id}`}
        style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
      >
        {todo.todo}
      </label>
      <img
        src={TodoDelete}
        alt="sil"
        className="delete-icon"
        style={{ cursor: 'pointer' }}
        onClick={() => onDelete(todo.id)}
      />
    </div>
  );
}