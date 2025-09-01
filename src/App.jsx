
import { useState } from 'react'
import './App.css'
import Home from './Home'

function App() {

  const [todoList, setToDoList] = useState([])
  let  saveToDoList = (event)=>{
     
      let todo = event.target.dolist.value;
      if(!todoList.includes(todo)){
        let finalDoList = [...todoList,todo]
        setToDoList(finalDoList)
      }
      else{
        alert("ToDo Already Exist...")
      }

       event.preventDefault()
   }

  let list = todoList.map((value,index)=>{
     return (<AddLi value={value} key={index} indexNumber={index} todoList={todoList} setToDoList={setToDoList}/>
     )
  })

  return (
    <>

    <div className='input'>
       <h2>To-Do List</h2>
       <form onSubmit={saveToDoList}>
         <input className='data' type='text' name='dolist'></input>
         <button type='submit'>Save</button>
       </form>
    </div>
    <div className='outerdiv'>
       <ul>
           {list}
       </ul>
    </div>
    </>
  )
}
export default App

function AddLi(props){
  const [status , setStatus] = useState(false)
  const deleteList = ()=>{
     const updateDoList =    props.todoList.filter((value,index)=>index != props.indexNumber)
      props.setToDoList(updateDoList)
  }
  const checkStatus = ()=>{
      setStatus(!status)
  }
  return (
      <li className={(status)?'deco':''}onClick={checkStatus}>{props.value} <span onClick={deleteList}>&times;</span></li>
  )
}