import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {

  let task = useRef("");
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks")) || []
  }
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
    // console.log(tasks)
  }, [tasks])


  function addtask() {

    let newtodo = { task: task.current.value, isCompleted: false }

    setTasks(t => [...t, newtodo])
    task.current.value = ""
  }

  function completeTodo(index) {
    setTasks((prev) =>
      prev.map((t, i) =>
        i === index ? { ...t, isCompleted: true } : t
      )
    );
  }
  function deleteTodo(index) {
    setTasks((prev) => prev.filter((_, i) => i !== index));
  }

  return (

    <div className="container">

      <h1>Todo List</h1>

      <form onSubmit={addtask} action="#">
        <input
          type="text"
          placeholder="Enter the task.."
          ref={task}
          required
        />
        <button type="submit">Add Task</button>

      </form>


      {/* Active Tasks */}

      <h2>Pending Tasks</h2>
      <ul>

        {
          tasks.map((t, i) => {
            if (!t.isCompleted) {
              return (
                <li key={i}>
                  <span className="tasktext">{t.task}</span>
                  <div className="btncss">
                    <button onClick={() => completeTodo(i)}>
                      Complete
                    </button>
                    <button
                      className='deletebtn'
                      onClick={() => deleteTodo(i)}
                    >
                      Delete
                    </button>
                  </div>

                </li>
              )
            }
          })
        }
      </ul>

      <h2>Completed Tasks</h2>
      <ul>

        {
          tasks.map((t, i) => {
            if (t.isCompleted) {
              return (
                <li key={i}>
                  {t.task}
                  <button className='completeddelet' onClick={() => deleteTodo(i)}>❌</button>
                </li>
              )

            }
          })
        }
      </ul>

    </div>
  )
}

export default App