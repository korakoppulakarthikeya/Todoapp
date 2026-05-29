import TodoItem from "./TodoItem";
import "../style/todolist.css";

function TodoList({
  todos,
  deleteTodo,
  toggleStatus
}) {

  return(
    <div className="todo-list">

      {todos.map(todo=>(
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleStatus={toggleStatus}
        />
      ))}

    </div>
  );
}

export default TodoList;