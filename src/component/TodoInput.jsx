import React, { useState } from 'react'

const TodoInput = (props) => {

  const {handleAddTodo} = props
  const [inputvalue, setInputValue] = useState('')

  return (
    <div className='input-container'>
      <input value={inputvalue} onChange={(e)=>{setInputValue(e.target.value)}} placeholder='Enter your todos..'/>
      <button onClick={()=>{
        if(!inputvalue){return}
        handleAddTodo(inputvalue)
        setInputValue('')
      }}>
          <i className="fa-solid fa-plus"></i>
      </button>
      </div>
  )
}

export default TodoInput
