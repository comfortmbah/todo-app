export default function TodoItem({ todo, onDelete, onToggle }) {

    return (
        <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-4 shadow-sm">
            <div className="flex items-center gap-3">
                <input 
                   type="checkbox"
                   checked={todo.completed}
                   onChange={() => onToggle(todo.id)}
                   className="h-5 w-5 cursor-pointer"
                />

                <span className={`font-medium ${todo.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                    {todo.text}
                </span>
            </div>

            <button 
                onClick={() => onDelete(todo.id)}
                className="rounded-lg bg-red-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-600">
                Delete
            </button>
        </div>
    )
}