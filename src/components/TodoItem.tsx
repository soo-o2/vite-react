import { type Todo } from "../App";

export default function TodoItem({
    todo, onRemove, onUpdate
}:  {
    todo: Todo;
    onRemove: (id: number) => void;
    onUpdate: (id: number) => void;
}) {
    return (
        <li>
            <input 
                type="checkbox" 
                checked={todo.done}
                onChange={() => onUpdate(todo.id)}
            />
            <span className={todo.done ? 'done' : ''}>{todo.text}</span>
            <button onClick={() => onRemove(todo.id)}>x</button>
        </li>
    );
}