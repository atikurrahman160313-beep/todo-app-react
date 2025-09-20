//useTodo.js
import { useContext } from 'react';
import TodoContext from '../context/TodoContext';

const useTodo = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodo must be used within TodoProvider');
  }
  return context;
};

export default useTodo;