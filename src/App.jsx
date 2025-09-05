import { useEffect, useState } from "react";
import Tasks from "./components/Tasks";
import AddTask from "./components/AddTask";
import { v4 as uuidv4 } from 'uuid';


function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem('tasks')) || []
    );

useEffect(() => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}, [tasks]);

useEffect(() => {
    const fetchTask = async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=5"
      );
      const data = await response.json();

      if (tasks.length === 0) {
        setTasks(data);
      }
    };
    fetchTask();
  }, []); // executa apenas no início


function onTaskClick(taskId) {
 const newTasks = tasks.map((task) => {
    if (task.id === taskId) {
        return {...task, isCompleted: !task.isCompleted};
    }
    return task;
});
setTasks(newTasks);
}

function onTaskDelete(taskId) {
    const newTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(newTasks);
}
  
function onAddTask(title, description) {
const newTask = {
    id: uuidv4(),
    title,
    description,
    isCompleted: false,
};
setTasks([...tasks, newTask]);

}




return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
              <h1 className="text-3xl text-slate-100 font-bolt text-center">Gerenciador de Tarerfas</h1>
      
      <AddTask 
      onAddTask={onAddTask}/>
      <Tasks 
      tasks={tasks} 
      onTaskClick={onTaskClick} 
      onTaskDelete={onTaskDelete} 
      
      />
      </div>
    </div>
  );
}

export default App;