import React from 'react'
import './App.css';

function App() {
  const [todos, setTodos] = React.useState([]);
  const [newTodo, setNewTodo] = React.useState("");
  const [editIndex, setEditIndex] = React.useState(null);
  const [editText, setEditText] = React.useState("");
  const [completedTodos, setCompletedTodos] = React.useState([]);
  const [NotcompletedTodos, setNotCompletedTodos] = React.useState([]);


  const handleAddTodo = () => {
    if (newTodo.trim() !== "") {
      setTodos([...todos, newTodo]);
      setNewTodo("");
    }
  };

  const handleDeleteTodo = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };
  const handleEditTodo = (index) => {
    setEditIndex(index);
    setEditText(todos[index]);
  };
  const handleSaveEdit = (index) => {
    const updatedTodos = todos.map((todo, i) => (i === index ? editText : todo));
    setTodos(updatedTodos);
    setEditIndex(null);
    setEditText("");
  };
  const handleTodosComplete = (index) => {
    const todo = todos[index];
    if (completedTodos.includes(todo)) {
      setCompletedTodos(completedTodos.filter((t) => t !== todo));
      setNotCompletedTodos([...NotcompletedTodos, todo]);
    } else {
      setCompletedTodos([...completedTodos, todo]);
      setNotCompletedTodos(NotcompletedTodos.filter((t) => t !== todo));
    }
  };

  return (
    <div>
      <h1>To-Do List</h1>
      <input
        type="text"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="Add a new task"
      />
      <button onClick={handleAddTodo}>Add</button>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {editIndex === index ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => handleSaveEdit(index)}>Save</button>
              </>
            ) : (
              <>
                {todo}
                
                <button onClick={() => handleEditTodo(index)}>Edit</button> <button onClick={() => handleDeleteTodo(index)}>Delete</button><br /><input type="radio" placeholder='completed' onChange={() => handleTodosComplete(index)}
                  checked={completedTodos.includes(todo)} /><p id='completed'>Completed</p><input type="radio" placeholder='Not completed' onChange={() => handleTodosComplete(index)}
                  checked={NotcompletedTodos.includes(todo)} /><p>Not Completed</p>
                
               
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

