import { useState } from "react";
import "../style/todoform.css";

function TodoForm({ addTodo }) {

  const [text,setText] = useState("");

  function submit(e){
    e.preventDefault();

    if(!text.trim()) return;

    addTodo(text);

    setText("");
  }

  return(
    <form
      onSubmit={submit}
      className="todo-form"
    >

      <input
        value={text}
        onChange={(e)=>
          setText(e.target.value)
        }
        placeholder="Enter task..."
      />

      <button>
        Add Task
      </button>

    </form>
  );
}

export default TodoForm;