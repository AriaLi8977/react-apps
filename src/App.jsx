import "./App.css";
import { useState } from "react";
import { nanoid } from "nanoid";
import Todo from "./components/Todo.jsx";
import Form from "./components/Form.jsx";
import FilterButton from "./components/FilterButton.jsx";

function App(props) {
  const [tasks, setTasks] = useState(props.tasks); //props is static

  const taskList = tasks?.map((task)=> <Todo 
    id={task.id}
    name={task.name}
    completed={task.completed}
    key={task.id}
    toggleTaskCompleted={toggleTaskCompleted}
    deleteTask={deleteTask}
    editTask={editTask}
  />);

  function addTask(name){
    const newTask = {id:`todo-${nanoid()}`, name, completed: false};
    setTasks([...tasks, newTask]);
  }
  
  function toggleTaskCompleted(id){
    const updatedTasks = tasks.map(task=>{
      if(task.id === id) return {...task, completed: !task.completed};
      return task;
    })
    setTasks(updatedTasks);
  }

  function deleteTask(id){
    const remainingTasks = tasks.filter(task=>id!=task.id)
    setTasks(remainingTasks);
  }

  function editTask(id, newName){
    const editedTasks = tasks.map(task=>{
      if(task.id===id) return {...task, name: newName}
      return task;
    })
    return setTasks(editedTasks);
  }

  return (
    <div className="todoapp stack-large">
      <h1>TodoMatic</h1>
      <Form addTask={addTask}/>
      <div className="filters btn-group stack-exception">
        <FilterButton FilterContent="All"/>
        <FilterButton FilterContent="Active"/>
        <FilterButton FilterContent="Completed"/>
      </div>
      <h2 id="list-heading">{taskList.length} task(s) remaining</h2>
      <ul
        role="list"
        className="todo-list stack-large stack-exception"
        aria-labelledby="list-heading">
        {taskList}
      </ul>
    </div>
  );
}

export default App;
