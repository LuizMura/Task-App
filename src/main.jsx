import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import TaskPage from "./Pages/TaskPage.jsx";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,   // rota inicial
  },
  {
    path: "/task",
    element: <TaskPage />,  // rota da página de tarefa
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
