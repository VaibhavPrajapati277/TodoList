import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [task, setTasks] = useState("");
  const [editIndex, setEditIndex] = useState(null); // 🔹 NEW

  const [todos, setTodos] = useState(() => {
    const data = localStorage.getItem("todos");
    return data ? JSON.parse(data) : [];
  });

  const [completedTodos, setCompletedTodos] = useState(() => {
    const data = localStorage.getItem("completedTodos");
    return data ? JSON.parse(data) : [];
  });


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // 🔹 Save completed todos
  useEffect(() => {
    localStorage.setItem("completedTodos", JSON.stringify(completedTodos));
  }, [completedTodos]);


  const addtask = (e) => {
    e.preventDefault();

    if (task.trim() === "") return;

    if (editIndex !== null) {
      const updatedTodos = [...todos];
      updatedTodos[editIndex] = task;
      setTodos(updatedTodos);
      setEditIndex(null);
      setTasks("");
      return;
    }

    let found = todos.includes(task)
    if (!found) {
      setTodos([...todos, task]);
      setTasks("");
    }
    else {
      window.alert("plz enter diffrent task")
    }

  }

  const deleteTodo = (index) => {
    const newTodos = todos.filter((todo, i) => i !== index);
    setTodos(newTodos);
  };

  const completeTodo = (index) => {
    const taskCompleted = todos[index];

    setCompletedTodos([...completedTodos, taskCompleted]);

    const remainingTodos = todos.filter((todo, i) => i !== index);
    setTodos(remainingTodos);
  };

  const editTodo = (index) => {
    setTasks(todos[index]);
    setEditIndex(index);
  };

  return (
    <>
      <div className="container">

        <h1>Todo List</h1>

        <form onSubmit={addtask}>
          <input
            type="text"
            placeholder="Enter the task.."
            value={task}
            onChange={(e) => setTasks(e.target.value)}
            required
          />

          {/* <button type="submit">Add Task</button> */}

          <button type="submit">
            {editIndex !== null ? "Update Task" : "Add Task"}
          </button>
        </form>


        {/* Active Tasks */}

        <h2>Pending Tasks</h2>
        <ul>

          {todos.map((todo, index) => (
            <li key={index}>
              <span className="tasktext">{todo}</span>

              <div className="btncss">
                <button onClick={() => completeTodo(index)}>
                  Complete
                </button>


                <button className="editbtn" onClick={() => editTodo(index)}>
                  ✏️
                </button>

                <button
                  className='deletebtn'
                  onClick={() => deleteTodo(index)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}

        </ul>



        {/* Completed Tasks */}
        <h2>Completed Tasks</h2>
        <ul>
          {completedTodos.map((todo, index) => (
            <li key={index} style={{ textDecoration: "line-through", color: "gray" }}>
              {todo}
            </li>
          ))} 
        </ul> 

      </div> 
    </>
  )
}

export default App