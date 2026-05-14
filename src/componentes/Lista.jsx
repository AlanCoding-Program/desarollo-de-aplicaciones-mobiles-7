import { useState } from "react"

export default function Lista() {
const [tasks, setTasks] = useState([])
const [task, setTask] = useState("")
const [busqueda, setBusqueda] = useState("")

const handlerAgregar = ()  => {
    if(task.trim() === "") return
    setTasks([...tasks, {id: Date.now(), tarea:task}])
    console.log(tasks)
    setTask("")
}

const handlerChange = (e) => {
    setTask(e.target.value)
}

const handlerEliminar = (id) => {
    const nuevasTasks = tasks.filter(task => task.id !== id)
    setTasks(nuevasTasks)
  }

const tareasFiltradas = tasks.filter(task =>
    task.tarea.toLowerCase().includes(busqueda.toLowerCase()))

  return (
<div className="lista-container">
        <h1>Lista de Tareas</h1>
        <input type="text" value={task} placeholder="introducir tarea" onChange={e => handlerChange(e)} />
        <button onClick={handlerAgregar} className="btn-agregar">Agregar</button>

        <input type="text" placeholder="Buscar tarea" onChange={(e) => setBusqueda(e.target.value)}/>

        {tareasFiltradas.map(task => (
          <div className="task-item" key={task.id}>
            <p>{task.tarea}</p>
            <button onClick={() => handlerEliminar(task.id)} className="btn-eliminar">X</button>
          </div>
          
          
        ))
        }
</div>
  )
}
