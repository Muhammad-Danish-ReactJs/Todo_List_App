import "../styles/TodoFilter.css";

export default function TodoFilter({ filter, setFilter, todos, onClearCompleted }) {
  const total = todos.length;
  const completed = todos.filter((t) => t.isDone).length;
  const active = total - completed;

  return (
    <div className="todo-filter-wrapper">
      <div className="todo-filter-tabs">
        {["all", "active", "completed"].map((f) => (
          <button
            key={f}
            className={`filter-tab ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      <div className="todo-stats">
        <span>{active} left</span>
        {completed > 0 && (
          <button className="clear-btn" onClick={onClearCompleted}>
            Clear completed ({completed})
          </button>
        )}
      </div>
    </div>
  );
}
