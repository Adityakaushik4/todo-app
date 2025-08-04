import { useState } from 'react'
import './App.css'
import { CreateTodo } from './components/CreateTodo'
import { Todo } from './components/Todo'
import { useEffect } from 'react'

function App() {
    const [todos, setTodos] = useState([])

    async function displaytodos() {
        try {
            const response = await fetch("http://localhost:3000/todos")
            const data = await response.json()
            setTodos(data.todos)
        } catch (error) {
            console.error('Error fetching todos:', error)
        }
    }
  
    useEffect(() => {
        displaytodos();
    }, [])
    
    return (
        <div className="app-container">
            <div className="app-header">
                <h1 className="app-title">Todo Manager</h1>
                <p className="app-subtitle">Stay organized and productive</p>
            </div>
            
            <CreateTodo displaytodos={displaytodos} />
            <Todo todos={todos} refreshtodos={displaytodos} />
        </div>
    )
}

export default App