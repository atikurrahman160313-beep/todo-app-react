//TodoList.jsx
// List of todos
import TodoItem from "./TodoItem";
import EmptyState from "./EmptyState";

const TodoList = ({ todos, onDeleteTodo, onToggleTodo }) => {
  if (todos.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDeleteTodo}
          onToggle={onToggleTodo}
        />
      ))}
    </div>
  );
};

export default TodoList;
