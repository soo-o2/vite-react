import { type Todo } from "../App";
import TodoItem from "./TodoItem";

export default function TodoList({
    todos, onRemove, onUpdate
}: {
    todos: Todo[];
    onRemove: (id: number) => void;
    onUpdate: (id: number) => void;
}) {
    return (
        <ul>
            {todos.map((t) => (
                <TodoItem 
                    todo={t}
                    onRemove={onRemove}
                    onUpdate={onUpdate}
                />
            ))}
        </ul>
    );
}