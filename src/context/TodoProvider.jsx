import { useReducer, useEffect } from "react";
import TodoContext from "./TodoContext";
import { todoReducer, initialState } from "./todoReducer";

const TodoProvider = ({ children }) => {
  // Load from localStorage on initial render
  const [state, dispatch] = useReducer(todoReducer, initialState, () => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? { todos: JSON.parse(savedTodos) } : initialState;
  });

  // Save to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(state.todos));
  }, [state.todos]);

  const value = {
    todos: state.todos,
    addTodo: (text) =>
      dispatch({
        type: "ADD_TODO",
        payload: { id: Date.now(), text, completed: false },
      }),
    deleteTodo: (id) => dispatch({ type: "DELETE_TODO", payload: id }),
    toggleTodo: (id) => dispatch({ type: "TOGGLE_TODO", payload: id }),
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export default TodoProvider;
