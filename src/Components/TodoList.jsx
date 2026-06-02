import TodoItem from "./TodoItem";

export default function TodoList({ todos, onToggle, onDelete }) {

    return (
        <div className="space-y-3">
            {todos.length === 0 ? (
                <p className="text-center text-gray-500">
                    No Tasks yet
                </p>
            ) : (
                todos.map((todo) => (
                    <TodoItem
                       key={todo.id}
                       todo={todo}
                       onToggle={onToggle}
                       onDelete={onDelete}
                    />
                ))
            )}
        </div>
    )
}