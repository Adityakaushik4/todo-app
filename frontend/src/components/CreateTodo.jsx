import react from "react";

export function CreateTodo(props){
    const [title, settitle] = react.useState("");
    const [description, setdescription] = react.useState("");
    
    return (
        <div className="create-todo-container fade-in">
            <h2 className="create-todo-title">Add New Todo</h2>
            <div className="input-group">
                <input 
                    className="todo-input"
                    type="text" 
                    placeholder="Enter todo title..." 
                    value={title}
                    onChange={function(e) {
                        const value = e.target.value
                        settitle(value)
                    }} 
                />
            </div>
            <div className="input-group">
                <input 
                    className="todo-input"
                    type="text" 
                    placeholder="Enter description..." 
                    value={description}
                    onChange={function(e) {
                        const value = e.target.value
                        setdescription(value)
                    }} 
                />
            </div>
            <button 
                className="add-button"
                onClick={async () => {
                    if(title.trim() && description.trim()) {
                        await fetch("http://localhost:3000/todo", {
                            method: "POST",
                            body: JSON.stringify({
                                title: title,
                                description: description
                            }),
                            headers: {
                                "Content-Type": "application/json"
                            }
                        })
                        // Clear inputs after adding
                        settitle("");
                        setdescription("");
                        // Refresh the todo list
                        props.displaytodos();
                    }
                }}
            >
                Add Todo
            </button>
        </div>
    )
}