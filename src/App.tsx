import Header from "./components/header/header";
import ToDoListData from "./data/to-do-list-data";
import { useEffect, useState } from "react";
import type { TTodoList } from "./model/to-do-item.model";
import ListCard from "./components/cards/ListCards";
import type IToDoItem from "./model/to-do-item.model";


export function App () {
  const [todoList, setTodoList] = useState<TTodoList>(ToDoListData);
  
  const handleAddItem = (title:string,done:boolean)=> {
    const lastItemIndex = todoList.length-1;
    const newItem:IToDoItem = {
      id: todoList.length>0?todoList[lastItemIndex].id+1:1,
      title,
      isDone:done
    }
    setTodoList((prevList)=> [...prevList, newItem])
  }
  
  useEffect(()=>{
    document.title=`TO DO List | ${todoList.length} items`
    return () => {
      console.log("useEffect cleanup is called");
      
    }
  },[todoList])

  return (
    <main>
      <Header onCreate={handleAddItem}/>
      <div className="relative -top-8 z-30 container mx-auto max-w-135.25 ">
        <ListCard data={todoList} />
      </div>
    </main>
  )
};