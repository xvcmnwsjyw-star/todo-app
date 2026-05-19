import { useState } from 'react'
import './App.css'

const TABS = ['All', 'Active', 'Completed']

const initialTasks = [
  { id: 1, text: 'Do coding challenges', active: true },
  { id: 2, text: 'Do coding challenges', active: true },
  { id: 3, text: 'Do coding challenges', active: false },
]

function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [currentTab, setCurrentTab] = useState('All')
  const [inputValue, setInputValue] = useState('')

  const getVisibleTasks = () => {
    if (currentTab === 'All') return tasks
    if (currentTab === 'Active') return tasks.filter(t => t.active)
    return tasks.filter(t => !t.active)
  }

  const handleAdd = () => {
    const text = inputValue.trim()
    if (!text) return
    setTasks(prev => [
      ...prev,
      { id: Date.now(), text, active: true },
    ])
    setInputValue('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAdd()
  }

  const handleToggle = (id) => {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, active: !t.active } : t)
    )
  }

  const handleDeleteOne = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const handleDeleteAll = () => {
    setTasks(prev => prev.filter(t => t.active))
  }

  const showAddSection = currentTab !== 'Completed'
  const visibleTasks = getVisibleTasks()
  const completedCount = tasks.filter(t => !t.active).length

  return (
    <div className="app">
      <h1>#todo</h1>

      <div className="tabs">
        {TABS.map(tab => (
          <button
            key={tab}
            className={`tab${currentTab === tab ? ' active' : ''}`}
            onClick={() => setCurrentTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {showAddSection && (
        <div className="add-row">
          <input
            type="text"
            placeholder="add details"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="btn-add" onClick={handleAdd}>
            Add
          </button>
        </div>
      )}

      <div className="task-list">
        {visibleTasks.length === 0 ? (
          <p className="empty">Không có task nào</p>
        ) : (
          visibleTasks.map(task => (
            <div key={task.id} className="task-item">
              <input
                type="checkbox"
                checked={!task.active}
                onChange={() => handleToggle(task.id)}
              />
              <span className={`task-label${!task.active ? ' done' : ''}`}>
                {task.text}
              </span>
              {currentTab === 'Completed' && (
                <button
                  className="btn-del"
                  onClick={() => handleDeleteOne(task.id)}
                  title="Xóa task"
                >
                  🗑
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {currentTab === 'Completed' && completedCount > 0 && (
        <div className="footer">
          <button className="btn-del-all" onClick={handleDeleteAll}>
            🗑 delete all
          </button>
        </div>
      )}
    </div>
  )
}

export default App
