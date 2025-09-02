
import Tabs from './component/Tabs'
import TodoList from './component/TodoList'
import TodoInput from './component/TodoInput'
import Header from './component/Header'
import { useEffect, useState } from 'react'

function App() {

  // const todos = [
  // { input: 'Hello! Add your first todo!', complete: true },
  // { input: 'Get the groceries!', complete: false },
  // { input: 'Learn how to web design', complete: false },
  // { input: 'Say hi to gran gran', complete: true },
  // ]
  useEffect(() => {
    if (!localStorage || !localStorage.getItem('todo-app')) { return }
    let db = JSON.parse(localStorage.getItem('todo-app'))
    setTodos(db.todos)
  }, [])

 function handleSaveData(currTodos) {
    localStorage.setItem('todo-app', JSON.stringify({ todos: currTodos }))
  }

  const [todos, setTodos] = useState([
    { input: 'Hello! Add your first todo!', complete: true }
  ])

  const [selectedTab, setSelectedTab] = useState('All')

  function handleAddTodo(newTodo){
    const newTodoList = [...todos,{input: newTodo, complete: false}]
    setTodos(newTodoList)
    handleSaveData(newTodoList)
  }

  function handleEditTodo(index){
      let newTodolist = [...todos]
      let completedTodo = todos[index]
      completedTodo['complete'] = true
      newTodolist[index] = completedTodo
      setTodos(newTodolist)
      handleSaveData(newTodolist)
  }

  function deleteTodo(index){
    let newTodoList = todos.filter((val,valIndex)=>{
      return valIndex !== index
    })
    setTodos(newTodoList)
    handleSaveData(newTodoList)
  }

  return (
    <>
      <Header todos = {todos} />
       <Tabs selectedTab={selectedTab} setSelectedTab={setSelectedTab}  todos = {todos}/>
       <TodoList handleEditTodo={handleEditTodo} deleteTodo={deleteTodo} todos = {todos} selectedTab={selectedTab}/>
       <TodoInput handleAddTodo={handleAddTodo} />

    </>
  )
}

export default App
