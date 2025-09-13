import { useEffect, useState } from "react";
import Tasks from "./components/Tasks";
import AddTask from "./components/AddTask";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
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
        return { ...task, isCompleted: !task.isCompleted };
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
    <div className="w-screen min-h-screen bg-gradient-to-br from-black via-emerald-900 to-emerald-900 flex flex-col justify-between p-6">
      {/* Conteúdo centralizado */}
      <div className="flex-1 flex flex-col items-center justify-center space-y-6">
        <h1 className="text-4xl text-white font-bold drop-shadow-md text-center">
          Gerenciador de Tarefas
        </h1>

        <div className="w-full max-w-md bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl flex flex-col gap-4">
          <AddTask onAddTask={onAddTask} />
          <Tasks
            tasks={tasks}
            onTaskClick={onTaskClick}
            onTaskDelete={onTaskDelete}
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 w-full bg-black/50 backdrop-blur-md text-white py-6 px-8 flex flex-col sm:flex-row items-center justify-between rounded-t-3xl shadow-inner gap-4">
        {/* Ícones sociais (esquerda) */}
        <div className="flex gap-4 items-center mb-4 sm:mb-0">
          <a
            href="https://www.linkedin.com/in/luizmura"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
            title="LinkedIn"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4.98 3.5C3.34 3.5 2 4.84 2 6.5S3.34 9.5 4.98 9.5 7.95 8.16 7.95 6.5 6.62 3.5 4.98 3.5zM2.4 21h5.15v-12H2.4v12zM9.42 9h4.92v1.65h.07c.69-1.31 2.37-2.7 4.87-2.7 5.2 0 6.17 3.41 6.17 7.84V21h-5.15v-6.53c0-1.56-.03-3.57-2.18-3.57-2.18 0-2.51 1.7-2.51 3.46V21H9.42v-12z" />
            </svg>
          </a>
          <a
            href="https://github.com/LuizMura"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400 transition-colors"
            title="GitHub"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.38.6.11.82-.26.82-.58v-2.17c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.35-1.75-1.35-1.75-1.1-.76.08-.74.08-.74 1.22.09 1.86 1.26 1.86 1.26 1.08 1.86 2.83 1.32 3.52 1.01.11-.78.42-1.32.76-1.62-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.39 1.24-3.23-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.53 11.53 0 013-.4c1.02.01 2.05.14 3 .4 2.28-1.55 3.28-1.23 3.28-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.23 0 4.63-2.81 5.65-5.48 5.95.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57C20.56 22.3 24 17.8 24 12.5 24 5.87 18.63.5 12 .5z" />
            </svg>
          </a>
        </div>
        {/* Direitos reservados (centro) */}
        <div className="text-center text-sm font-medium">
          © {new Date().getFullYear()} Luiz Murakami.
          <br />
          Todos os direitos reservados.
        </div>
        {/* Créditos OpenWeather (direita) */}
        <div className="text-center text-sm sm:text-right">
          <p>Resultados fornecidos por</p>
          <p>
            <a
              href="https://openweathermap.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-yellow-400"
            >
              OpenWeather
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
