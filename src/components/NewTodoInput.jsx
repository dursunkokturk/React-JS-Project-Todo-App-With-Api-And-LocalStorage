import { useState } from 'react';

export default function NewTodoInput({ onAdd }) {
  const [text, setText] = useState('');

  const submit = () => {
    if (onAdd(text)) setText('');
  };

  return (
    <div className="new-todo">
      <input type="checkbox" name="todo" id="new-todo-check" disabled />
      <input
        type="text"
        name="new-todo-text"
        id="new-todo-text"
        value={text}
        placeholder="Create a new todo"
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
        className="new-todo-text"
      />
    </div>
  );
}