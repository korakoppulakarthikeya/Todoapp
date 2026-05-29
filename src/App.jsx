import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./App.css";

const API = "http://localhost:3000/todos";

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetchTodos();
  }, []);

  async function fetchTodos() {
    const res = await fetch(API);
    const data = await res.json();
    setTodos(data);
  }

  async function addTodo(text) {
    const todo = {
      text,
      status: "active"
    };

    const res = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(todo)
    });

    const data = await res.json();
    setTodos([...todos, data]);
  }

  async function deleteTodo(id) {
    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    setTodos(todos.filter(todo => todo.id !== id));
  }

  async function toggleStatus(todo) {
    const updatedTodo = {
      ...todo,
      status:
        todo.status === "active"
          ? "completed"
          : "active"
    };

    await fetch(`${API}/${todo.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedTodo)
    });

    setTodos(
      todos.map(t =>
        t.id === todo.id
          ? updatedTodo
          : t
      )
    );
  }

  const activeCount = todos.filter(
    t => t.status === "active"
  ).length;
const completedCount = todos.filter(
  t => t.status === "completed"
).length;

return (
  <>
    <Navbar />

    <section id="home" className="hero">
      <h1>Welcome to Todo Manager</h1>
      <p>Organize your daily tasks efficiently.</p>
    </section>

    <section id="tasks" className="app">
      <div className="todo-card">

        <h1>✨ Todo Manager</h1>

        <div className="stats">
          <div>Total: {todos.length}</div>
          <div>Active: {activeCount}</div>
          <div>Completed: {completedCount}</div>
        </div>

        <TodoForm addTodo={addTodo} />

        <TodoList
          todos={todos}
          deleteTodo={deleteTodo}
          toggleStatus={toggleStatus}
        />

      </div>
    </section>

    <section id="about" className="about">
      <h2>About</h2>

      <p className="about-text">
        This Todo Application is built using React,
        CSS and JSON Server. It supports task
        creation, activation/deactivation,
        deletion and persistent storage.
      </p>
    </section>

    <Footer />
  </>
);
  
}


export default App;