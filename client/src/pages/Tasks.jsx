import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'
import TaskCard from '../components/TaskCard.jsx'

function Tasks() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  // ── State ─────────────────────────────────────────────────
  const [tasks,       setTasks]       = useState([])     // list of all tasks
  const [loading,     setLoading]     = useState(true)   // loading tasks
  const [error,       setError]       = useState('')
  const [showForm,    setShowForm]    = useState(false)  // show/hide add task form
  const [editTask,    setEditTask]    = useState(null)   // task being edited (null = adding new)

  // form fields
  const [title,       setTitle]       = useState('')
  const [description, setDescription] = useState('')
  const [status,      setStatus]      = useState('pending')

  // ── Helper: axios headers with JWT token ─────────────────
  // Every request to /api/tasks needs the token in the header
  // user.token = the JWT token saved after login
  const authHeader = {
    headers: { Authorization: `Bearer ${user.token}` }
  }

  // ── Fetch all tasks when page loads ──────────────────────
  useEffect(() => {
    fetchTasks()
  }, [])
  // [] = run only once when component first loads (like componentDidMount)

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/tasks', authHeader)
      setTasks(res.data) // res.data = array of task objects
    } catch (err) {
      setError('Failed to load tasks')
    } finally {
      setLoading(false)
    }
  }

  // ── Add or Update task ────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim()) return // don't submit if title is empty

    try {
      if (editTask) {
        // ── UPDATE existing task ────────────────────────────
        const res = await axios.put(
          `http://localhost:5000/api/tasks/${editTask._id}`,
          { title, description, status },
          authHeader
        )
        // replace the old task in the list with updated task
        setTasks(tasks.map(t => t._id === editTask._id ? res.data : t))

      } else {
        // ── CREATE new task ─────────────────────────────────
        const res = await axios.post(
          'http://localhost:5000/api/tasks',
          { title, description, status },
          authHeader
        )
        setTasks([res.data, ...tasks])
        // add new task to the FRONT of the list
      }

      resetForm() // clear form and hide it

    } catch (err) {
      setError('Failed to save task')
    }
  }

  // ── Delete task ───────────────────────────────────────────
  const handleDelete = async (taskId) => {
    if (!window.confirm('Delete this task?')) return
    // window.confirm = shows a confirmation popup

    try {
      await axios.delete(`http://localhost:5000/api/tasks/${taskId}`, authHeader)
      setTasks(tasks.filter(t => t._id !== taskId))
      // filter = return all tasks EXCEPT the deleted one
    } catch (err) {
      setError('Failed to delete task')
    }
  }

  // ── Open form to edit a task ──────────────────────────────
  const handleEdit = (task) => {
    setEditTask(task)         // remember which task we're editing
    setTitle(task.title)      // fill form with task's current values
    setDescription(task.description)
    setStatus(task.status)
    setShowForm(true)         // show the form
  }

  // ── Reset form back to empty ──────────────────────────────
  const resetForm = () => {
    setTitle('')
    setDescription('')
    setStatus('pending')
    setEditTask(null)
    setShowForm(false)
  }

  // ── Logout ────────────────────────────────────────────────
  const handleLogout = () => {
    logout()           // clears user from context + localStorage
    navigate('/login') // redirect to login page
  }

  // ── Render ────────────────────────────────────────────────
  return (
    <div style={styles.container}>

      {/* ── Top navbar ── */}
      <div style={styles.navbar}>
        <h1 style={styles.logo}>📋 TaskBuddy</h1>
        <div style={styles.navRight}>
          <span style={styles.welcome}>Hello, {user.name}!</span>
          <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div style={styles.main}>

        {/* ── Error message ── */}
        {error && <p style={styles.error}>{error}</p>}

        {/* ── Add Task Button ── */}
        {!showForm && (
          <button style={styles.addBtn} onClick={() => setShowForm(true)}>
            + Add New Task
          </button>
        )}

        {/* ── Add / Edit Task Form ── */}
        {showForm && (
          <div style={styles.formCard}>
            <h3 style={styles.formTitle}>
              {editTask ? 'Edit Task' : 'Add New Task'}
            </h3>

            <form onSubmit={handleSubmit}>
              <input
                style={styles.input}
                type="text"
                placeholder="Task title *"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <textarea
                style={{ ...styles.input, height: '80px', resize: 'vertical' }}
                placeholder="Description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <select
                style={styles.input}
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>

              <div style={styles.formButtons}>
                <button style={styles.saveBtn} type="submit">
                  {editTask ? 'Update Task' : 'Save Task'}
                </button>
                <button style={styles.cancelBtn} type="button" onClick={resetForm}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ── Task List ── */}
        {loading ? (
          <p style={styles.center}>Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p style={styles.center}>No tasks yet. Add your first task! 🎯</p>
        ) : (
          <div style={styles.taskList}>
            {tasks.map(task => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  container:   { minHeight: '100vh', backgroundColor: '#f0f2f5' },
  navbar:      { backgroundColor: '#4f46e5', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  logo:        { color: 'white', margin: 0, fontSize: '22px' },
  navRight:    { display: 'flex', alignItems: 'center', gap: '16px' },
  welcome:     { color: 'white', fontSize: '15px' },
  logoutBtn:   { padding: '8px 16px', backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.4)', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' },
  main:        { maxWidth: '700px', margin: '0 auto', padding: '24px 16px' },
  error:       { backgroundColor: '#fee2e2', color: '#dc2626', padding: '10px', borderRadius: '8px', marginBottom: '16px' },
  addBtn:      { padding: '12px 24px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', marginBottom: '24px' },
  formCard:    { backgroundColor: 'white', padding: '20px', borderRadius: '12px', marginBottom: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  formTitle:   { margin: '0 0 16px', color: '#1a1a2e' },
  input:       { width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '15px', marginBottom: '12px', boxSizing: 'border-box', fontFamily: 'inherit' },
  formButtons: { display: 'flex', gap: '12px' },
  saveBtn:     { padding: '10px 24px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' },
  cancelBtn:   { padding: '10px 24px', backgroundColor: '#f1f1f1', color: '#444', border: 'none', borderRadius: '8px', fontSize: '15px', cursor: 'pointer' },
  taskList:    { display: 'flex', flexDirection: 'column', gap: '12px' },
  center:      { textAlign: 'center', color: '#888', marginTop: '40px', fontSize: '16px' }
}

export default Tasks
