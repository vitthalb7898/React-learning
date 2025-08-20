import {useSelector , useDispatch} from 'react-redux';
import { removeTodo , updateTodo } from '../features/todo/todoSlice';

import { useState } from 'react';
export const Todos =() =>{
   
   const todos = useSelector((state)=> state.todos)
   const dispatch = useDispatch()

   const Todo = ({todo : {id , text}}) => {
     const [status , setStatus] = useState(false);
    const deleteTodo=()=>{
        dispatch(removeTodo(id));
    }
    const updateText=()=>{
       setStatus(true);
    }


    const UpdateTodo=(props)=>{
    const[newText , setNewText] = useState('')
    const updateTodoText =() =>{
        dispatch(updateTodo({id:props.id , text:newText}))
        setStatus(false);
    }
    return(
        <div>
            <input type="text" onChange={(e)=>setNewText(e.target.value)} value={newText} placeholder="Enter New Todo" />
            <button onClick={updateTodoText}>Update</button>
        </div>
    )
}

    
     return (
        <div>

            <h1>{text}</h1>
            
            {status?null:<button onClick={deleteTodo}>Delete Todo</button>}
            {status?<UpdateTodo id={id}/>:<button onClick={updateText}>Update Todo</button>}

        </div>
     )
   }
    return (<>
    <div>Todos</div>
        {todos.map((element) => <Todo key={element.id} todo={element}/>)}

    </>
    )
}

