import "./styles/global.css";
import useTodos from "./hooks/useTodos";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  const { todos, addTodo, deleteTodo, toggleDone, clearCompleted } = useTodos();
  const completed = todos.filter((t) => t.isDone).length;

  return (
    <div style={{ width: "100%" }}>
      <div style={{ marginBottom: "32px" }}>
        <h1 style={{
          fontSize: "1.9rem",
          fontWeight: 700,
          letterSpacing: "-0.5px",
          marginBottom: "4px"
        }}>
          My Tasks
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
          {todos.length === 0
            ? "No tasks yet — start by adding one!"
            : `${completed} of ${todos.length} completed`}
        </p>
      </div>

      <TodoInput onAdd={addTodo} />
      <TodoList
        todos={todos}
        onDelete={deleteTodo}
        onToggle={toggleDone}
        onClearCompleted={clearCompleted}
      />
    </div>
  );
}

export default App;
