import { useState } from "react";
import TodoItem from "./TodoItem";
import TodoFilter from "./TodoFilter";
import "../styles/TodoList.css";

export default function TodoList({ todos, onDelete, onToggle, onClearCompleted }) {
  const [filter, setFilter] = useState("all");

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.isDone;
    if (filter === "completed") return t.isDone;
    return true;
  });

  return (
    <div className="todo-list-wrapper">
      <TodoFilter
        filter={filter}
        setFilter={setFilter}
        todos={todos}
        onClearCompleted={onClearCompleted}
      />
      <div className="todo-list">
        {filtered.length === 0 ? (
          <div className="todo-empty">
            <span>✓</span>
            <p>{filter === "completed" ? "No completed tasks yet" : "Nothing here — add a task above!"}</p>
          </div>
        ) : (
          filtered.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onDelete={onDelete}
              onToggle={onToggle}
            />
          ))
        )}
      </div>
    </div>
  );
}
