import { useState } from "react";
import {useDispatch} from 'react-redux'
import {addTodo} from "../features/todo/todoSlice"
export const AddTodo =() =>{
    const [input , setInput] = useState('');
    const dispatch = useDispatch();

    const addTodoHandler=(e)=>{
       
        dispatch(addTodo(input))
        setInput('');
    }
    return (
        <div>
            <input type="text" placeholder="Enter a todo" onChange={(e)=>setInput(e.target.value)} value ={input}/>
            <button onClick={addTodoHandler}>Add Todo</button>
        </div>
    )
}