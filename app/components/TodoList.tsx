
import { Todo } from "../types/todo";
import  TodoItem from "./TodoItem";


type Props = {
    todos: Todo[];
    deleteTodo:(id:number) => void ; 
    handleToggle:(id:number) => void;
    editingId:number |null;
    handleEdit: (id: number) => void;
    saveEdit:(id:number ,text:string) => void;
    cancelEdit:() => void;
    };

    
export default function TodoList ({todos ,deleteTodo , handleToggle , editingId ,handleEdit,cancelEdit , saveEdit}: Props)  {


    return (

        <div>
            {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} deleteTodo={deleteTodo} handleToggle={handleToggle} editingId={editingId} handleEdit={handleEdit} cancelEdit={cancelEdit}
                saveEdit={saveEdit}/>
            ))}
        </div>
        
    );
} 