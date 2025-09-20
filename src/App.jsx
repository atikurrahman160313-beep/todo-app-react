//App.jsx
import TodoProvider from "./context/TodoProvider";
import useTodo from "./hooks/useTodo";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";
import ThemeToggle from "./components/ThemeToggle";
import "./styles/TodoApp.css";

const TodoAppContent = () => {
  const { todos, addTodo, deleteTodo, toggleTodo } = useTodo();

  return (
    <div className="todo-app">
      <ThemeToggle />
      <Header />
      <main className="main-content">
        <TodoForm onAddTodo={addTodo} />
        <TodoList
          todos={todos}
          onDeleteTodo={deleteTodo}
          onToggleTodo={toggleTodo}
        />
      </main>
      <Footer todoCount={todos.length} />
    </div>
  );
};

const App = () => {
  return (
    <TodoProvider>
      <TodoAppContent />
    </TodoProvider>
  );
};

export default App;
