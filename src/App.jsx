import { useState } from "react"; 
import TodoList from "./Components/TodoList"; 
import { useEffect } from "react";

function App() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');

    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  function handleSubmit(e) {
    e.preventDefault();

    if (!task.trim()) return

    setTodos([...todos, {
      id: Date.now(),
      text: task,
      completed: false,
    }])

    setTask('');
  }

  function handleDelete(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function handleToggle(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? {...todo, completed: !todo.completed } : todo
      )
    );
  }

  return (
    <div className=" min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-lg">
        <h1 className="mb-6 text-center text-3xl font-bold">Todo App</h1>

        <form 
          onSubmit={handleSubmit}
          className="mb-6 flex gap-3">

          <input
             type="text"
             placeholder="Add a task..."
             value={task}
             onChange={(e) => setTask(e.target.value)}
             className="flex-1 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-black"
          />

          <button
            type="submit"
            className="rounded-lg bg-black px-5 py-3 font-medium text-white transition hover:bg-gray-800">
            Add
          </button>
        </form>

        <TodoList
           todos={todos}
           onDelete={handleDelete}
           onToggle={handleToggle}
        />
      </div>
    </div>
  );
}

export default App;