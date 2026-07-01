import "../styles/TodoItem.css";

export default function TodoItem({ todo, onDelete, onToggle }) {
  return (
    <div className={`todo-item ${todo.isDone ? "done" : ""}`}>
      <button
        className={`todo-check ${todo.isDone ? "checked" : ""}`}
        onClick={() => onToggle(todo.id)}
        aria-label="Toggle done"
      >
        {todo.isDone && (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </button>
      <span className="todo-text">{todo.task}</span>
      <button
        className="todo-delete"
        onClick={() => onDelete(todo.id)}
        aria-label="Delete task"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6l-1 14H6L5 6" />
          <path d="M10 11v6M14 11v6" />
          <path d="M9 6V4h6v2" />
        </svg>
      </button>
    </div>
  );
}
