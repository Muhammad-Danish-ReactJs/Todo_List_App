import { useState } from "react";
import "./TodoList.css";
import { v4 as uuidv4 } from "uuid";

export default function TodoList2() {
  let [todos, setTodos] = useState([{ task: "Sample Task", id: uuidv4() }]);

  let [newTodo, setNewTodo] = useState("");

  let addNewTask = () => {
    setTodos((prevTodo) => {
      return [...prevTodo, { task: newTodo, id: uuidv4() }];
    });
    setNewTodo("");
  };

  //   Update
  let updateTodoValue = (event) => {
    setNewTodo(event.target.value);
  };

  let deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id != id));
  };

  let upperCaseOne = (id) => {
    setTodos(
      todos.map((prevTodo) => {
        if (prevTodo.id == id) {
          return {
            ...prevTodo,
            task: prevTodo.task.toUpperCase(),
        }
          }else{
            return {
                ...prevTodo,
            }}
      })
    );
  };
  return (
    <div>
      <input
        type="text"
        placeholder="Add New Task"
        value={newTodo}
        onChange={updateTodoValue}
      />{" "}
      &nbsp;
      <button onClick={addNewTask}>Add Task</button>
      <br />
      <br />
      <br />
      <br />
      <hr />
      <h2>Todo List</h2>
      <ul>
        {todos.map((todo) => {
          return (
            <li key={todo.id}>
              {todo.task}
              &nbsp;&nbsp;&nbsp;&nbsp;
              <button onClick={() => deleteTodo(todo.id)}>Delete</button>
              &nbsp;&nbsp;
              <button onClick={() => upperCaseOne(todo.id)}>
                upperCaseOne
              </button>
              &nbsp;&nbsp;
              <button>MarkasDone</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
