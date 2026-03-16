import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import "./Todo.css"

export default function Todo(){

    let [arr,setArr]=useState([{task:"sample task", id: uuidv4(), isDone:false}])
    let [todo,setTodo]=useState("")

    function add(){
        setArr((preArr)=>{
            return [...preArr, {task: todo, id: uuidv4(), isDone:false} ]
        })
        setTodo("")

    }

    function del(id){
        console.log(id)
        setArr( (preArr)=>{
            return arr.filter( (arr)=> arr.id!=id)
        } )
    }

    function upper(){
        // setArr( arr.map((item)=>{
        //     return {...item, task: item.task.toUpperCase()}
        // }))

        setArr((preVal)=>{
            return preVal.map((item)=>{
                return {...item, task: item.task.toUpperCase()}
            })
        })
    }

    

    function oneUpper(id){
        // console.log(id)
        setArr((preArr)=>{
            return preArr.map((item)=>{
                if(item.id===id){
                    return {...item, task: item.task.toUpperCase()}
                }else{
                    return {...item}       //returning the original item
                }
            })
        })
    }

    
    function oneDone(id){
        setArr((preArr)=>{
            return preArr.map((item)=>{
                if(item.id===id){
                    return {...item, isDone: !item.isDone}
                }else{
                    return item
                }
            })
        })
    }

    function allDone(){
        setArr((preArr)=>{
            return preArr.map((item)=>{
                // return {...item, isDone:!item.isDone}
                return {...item, isDone:true}
            })
        })
    }

    return(
        <>
        <div>
            <h1>Add Todo List</h1>
            <input type="text" placeholder="enter tasks" value={todo} onChange={(e)=>setTodo(e.target.value)}/>
            <button className="add" style={{backgroundColor:"#FFFF5C", color:"black"}} onClick={add}>Add</button>
            
            <div className="tasks">
            <ul>
                {arr.map((item)=>{
                    return(
                        <li key={item.id}>

                            <span style={ {textDecoration: item.isDone ? "line-through":"none", paddingLeft:"0px"}}>
                                {item.task}
                            </span>

                            <div className="btns">
                                <button style={{backgroundColor:"red"}}  onClick={ ()=>del(item.id) }>Delete</button>
                                <button onClick={()=> oneUpper(item.id)}>UpperCase</button>
                                <button style={{backgroundColor:"green"}} onClick={()=>oneDone(item.id)}>Mark as Done</button>
                            </div>
                        </li>
                    )
                })}
            </ul>
            </div>
            <br />
            <button onClick={upper}>UpperCaseAll</button><br />
            <button style={{backgroundColor:"green"}} onClick={allDone}>All Done</button>
        </div>
        </>
    )
}