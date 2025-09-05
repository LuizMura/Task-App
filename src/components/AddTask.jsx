import { useState } from "react";
import Input from "./Input";


function AddTask({onAddTask}) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
        <Input 
        type="text" 
        placeholder="Digite o titulo da tarefa" 
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        />
        <Input 
        type="text" 
        placeholder="Digite adescrição da tarefa" 
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        />
        
        <button
        onClick={() => {
            if (!title || !description) {
                alert("Por favor, preencha todos os campos");
                return;
            }
            onAddTask(title, description);
            setTitle('');
            setDescription('');
        }}
        className="w-full bg-slate-500 text-white p-2 rounded-md">Adicionar Tarefa</button>
        </div>
        )
}
export default AddTask;
