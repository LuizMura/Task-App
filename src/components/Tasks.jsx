import { ChevronRightIcon, TrashIcon, CheckIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";   // <-- faltava isso



function Tasks({tasks, onTaskClick, onTaskDelete}) {
    const navigate = useNavigate();

function onSeeDetailsClick(task) {
    navigate(`/task?title=${task.title}&description=${task.description}`);
}

return (
    <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
        {tasks.map((task) => (
        <li key={task.id} className="flex gap-2">
        <button 
            onClick={() => onTaskClick(task.id)} 
            className={`bg-slate-400 text-left w-full flex items-center gap-2 text-white p-2 rounded-md ${
                task.isCompleted && "line-through"
                }`}
                >
                    {task.isCompleted && <CheckIcon />}
            {task.title}
           
            </button>
        <button onClick={() => onSeeDetailsClick(task)} 
        className="bg-slate-400 text-white p-2 rounded-md"><ChevronRightIcon /></button>
        
        <button onClick={() => onTaskDelete(task.id)} 
        className="bg-slate-400 text-white p-2 rounded-md"><TrashIcon /></button>

        </li>

    ))}</ul>
)

}
export default Tasks;