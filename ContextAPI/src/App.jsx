import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { TodoProvider } from './contexts/todoContext';

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    setTodos((prev) => [  {id: Date.now(), ...todo}, todo]); //
  }

  const removeTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id)); //
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => todo.id === id ? {...todo, completed: !todo.completed} : todo)); //
  }

  const updateTodo = (id, newText) => {
    setTodos(todos.map(todo => todo.id === id ? {...todo, text: newText} : todo)); //
  }

  return (
    <TodoProvider value={{todos, addTodo , removeTodo, toggleTodo , updateTodo}}>
      <div>
        <h1>Todo App with Context API</h1>
        <input type="text" placeholder="Add a todo" onKeyDown={(e) => {
          if(e.key === 'Enter') {
            setTodos([...todos, {id: Date.now(), text: e.target.value, completed: false}]);
            e.target.value = '';
          }
        }} />
        <ul>
          {todos.map(todo => (
            <li key={todo.id} style={{textDecoration: todo.completed ? 'line-through' : 'none'}}>
              {todo.text}
              <button onClick={() => {
                setTodos(todos.filter(t => t.id !== todo.id));
              }}>Delete</button>
              <button onClick={() => {
                setTodos(todos.map(t => t.id === todo.id ? {...t, completed: !t.completed} : t));
              }}>{todo.completed ? 'Undo' : 'Complete'}</button>
            </li>
          ))}
        </ul>
      </div>



    </TodoProvider>
  )
}

export default App
