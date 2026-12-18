import "./home.css";
import { useState,useRef } from "react";
import Footer from "../../components/footer/Footer";
function Home() {
  const [tasks, setTasks] = useState(["give HCS a gift", "Go to the gym", "Learn java script"]);
  const inputRef = useRef(null);

  const AddTask = () => {
    const newTask = inputRef.current.value;
    if (newTask.trim() === "") {
      alert("Please enter a task");
      return;
    }
    setTasks([...tasks, newTask]);
    inputRef.current.value = "";
    inputRef.current.focus()
  };
  const RemoveTask = (id) => {
    const newTasks = tasks.filter((task, index) => index !== id);
    setTasks(newTasks);
  };

  return (
    <div>
      <h1 className="title">To-do-list</h1>
      <div className="container">
        <input className="input" type="text" placeholder="Add a task..." ref={inputRef} onKeyDown={(e)=> {if(e.key ==="Enter")AddTask()}} />
        <button className="buttonAdd" onClick={AddTask}>
          Add
        </button>
        <h3 className="subtitle">Tasks :</h3>
        {tasks.map((task, index) => (
          <div key={index} className="card">
            <p key={index} className="task">
              {task}
            </p>
            <button className="buttonRemove" onClick={() => RemoveTask(index)}>
              Remove
            </button>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}

export default Home;
