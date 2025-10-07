import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import { useTasks } from "./hooks/useTasks";

function App() {
  const { tasks, loading, error, addTask, toggleTask, deleteTask } = useTasks();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Gestor de Tareas
          </h1>
          <p className="text-gray-600">
            Organiza tu trabajo de manera eficiente
          </p>
        </header>

        <div className="bg-white rounded-lg shadow-md p-6">
          <TaskForm onSubmit={addTask} />
          <TaskList
            tasks={tasks}
            loading={loading}
            error={error}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        </div>

        <footer className="mt-8 text-center text-gray-500 text-sm">
          <p>
            Total de tareas: {tasks.length} | Completadas:{" "}
            {tasks.filter((t) => t.completada).length}
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
