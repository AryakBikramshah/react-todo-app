
const Header = (props) => {

  const {todos} = props
  const todoLength = todos.length
  const isTaskPlural = todoLength !== 1
  const TaskOrTasks = isTaskPlural ? 'tasks' : 'task'

  return (
    <header>
      <h1 className="text-gradient">You have {todoLength} open {TaskOrTasks}</h1>
    </header>
  )
}

export default Header
