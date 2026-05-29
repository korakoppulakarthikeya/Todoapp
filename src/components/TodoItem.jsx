import "../style/todoitem.css";

function TodoItem({
  todo,
  deleteTodo,
  toggleStatus
}) {

  return(

    <div
      className={`todo-item
      ${todo.status}`}
    >

      <span>
        {todo.text}
      </span>

      <div className="actions">

        <button
          className="toggle-btn"
          onClick={() =>
            toggleStatus(todo)
          }
        >

          {todo.status === "active"
            ? "Deactivate"
            : "Activate"}

        </button>

        <button
          className="delete-btn"
          onClick={() =>
            deleteTodo(todo.id)
          }
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default TodoItem;