import { useState, useRef } from "react";
import TodoTemplate from "./components/TodoTemplate";
import TodoInsert from "./components/TodoInsert";
import TodoList from "./components/TodoList";

export type Todo = {
  id: number;
  text: string;
  done: boolean;
};

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const nextId = useRef(1);
  const handleAdd = (text: string) => {
    setTodos((prev) => [...prev, {id: nextId.current++, text, done: false }]);
  };
  const handleRemove = (id: number) => {
    setTodos(todos.filter((x) => x.id !== id));
  };
  const handleUpdate = (id: number) => {
    setTodos(todos.map((x) => (x.id === id? {...x, done: !x.done} : x)));
  };

  return (
    <TodoTemplate>
      <h1>Todo List</h1>
      <TodoInsert onAdd={handleAdd}/>
      <TodoList 
        todos={todos}
        onRemove={handleRemove}
        onUpdate={handleUpdate}
      />
    </TodoTemplate>
  );
}