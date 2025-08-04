export function Todo({todos, refreshtodos}){
    // Show empty state if no todos
    if(!todos || todos.length === 0) {
        return (
            <div className="todo-list-container fade-in">
                <h2 className="todo-list-title">Your Todos</h2>
                <div className="empty-state">
                    <div className="empty-state-icon">📝</div>
                    <div className="empty-state-text">No todos yet. Add one above!</div>
                </div>
            </div>
        )
    }

    return (
        <div className="todo-list-container fade-in">
            <h2 className="todo-list-title">Your Todos ({todos.length})</h2>
            {todos.map(function(todo){
                async function done(id){
                    await fetch("http://localhost:3000/completed", {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ id })
                    })
                    refreshtodos()
                }
                
                return (
                    <div key={todo._id} className={`todo-item fade-in ${todo.completed ? 'completed' : ''}`}>
                        <h3 className="todo-title">{todo.title}</h3>
                        <p className="todo-description">{todo.description}</p>
                        <button 
                            className={`complete-button ${todo.completed ? 'completed' : ''}`}
                            onClick={() => done(todo._id)}
                            disabled={todo.completed}
                        >
                            {todo.completed ? 'Completed ✓' : 'Mark Complete'}
                        </button>
                    </div>
                )
            })}
        </div>
    )
}