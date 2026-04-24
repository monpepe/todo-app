
import { Todo } from "../types/todo";
import { useState } from "react";


type Props = {
    todo: Todo;
    deleteTodo : (id:number) => void;
    handleToggle:(id:number) => void;
    editingId:number | null;
    handleEdit: (id: number) => void;
    saveEdit:(id:number ,text:string) => void;
    cancelEdit:() => void;
};

export default function TodoItem  ({ todo, deleteTodo, handleToggle ,editingId, handleEdit ,cancelEdit,saveEdit}: Props)  {

    const [editText,setEditText] = useState(todo.text); 
    console.log("handleEdit",handleEdit);
    return (
    <div>
        <div>
            <p>{todo.id}</p>
            {editingId === todo.id ? (
                <input 
                type="text" 
                className="border border-gray-300 rounded w-full"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => {
                    if(e.key === "Enter"){
                        saveEdit(todo.id,editText);
                    } else if   
                    (e.key === "Escape"){
                    cancelEdit();
                 }
                }}
                />)
                :<p className="border border-gray-300 rounded w-full">
                    {todo.text}
                </p>}
            <p>{todo.completed ? "⭕️" : "❌"}</p>
            
            <span className="bg-amber-50 text-stone-950 mx-2">
                <button onClick={() => {
                    deleteTodo(todo.id)}}>削除
                </button>
            </span>

            <span className="bg-amber-50 text-stone-950 mx-2">
                <button onClick={() => {
                    handleToggle(todo.id)
                }}>切り替え</button>
            </span>
            
           <button  onClick={() => handleEdit(todo.id)} >
            編集
           </button>

           
        </div>


    </div>
    );
};    