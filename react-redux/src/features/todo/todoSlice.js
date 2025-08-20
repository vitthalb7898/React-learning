import {createSlice , nanoid} from '@reduxjs/toolkit';

const initialState = {
    todos:[],
}

const sayHello = (state , action)=>{
    const todo = {
        id : nanoid(),
        text: action.payload
    }
    state.todos.push(todo)
}

export const todoSlice = createSlice({
    name:'todo',
    initialState,
    reducers:{
        addTodo : sayHello ,
        removeTodo : (state , action)=>{
            state.todos=state.todos.filter((element)=>element.id !==action.payload)
        },
        updateTodo : (state , action) =>{
            const{id , text} = action.payload;
            state.todos=state.todos.map((element)=> element.id===id?{...element , text : text} : element)
        }
    }
})

export const {addTodo , removeTodo , updateTodo} = todoSlice.actions

export default todoSlice.reducer
