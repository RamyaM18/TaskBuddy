// TaskCard = shows ONE task with its title, description, status, edit & delete buttons

function TaskCard({ task, onEdit, onDelete }) {
  // task    = the task object { _id, title, description, status, createdAt }
  // onEdit  = function to call when Edit is clicked
  // onDelete = function to call when Delete is clicked

  // ── Status badge color ────────────────────────────────────
  const statusColor = {
    'pending':     { backgroundColor: '#fef3c7', color: '#92400e' },  // yellow
    'in-progress': { backgroundColor: '#dbeafe', color: '#1e40af' },  // blue
    'completed':   { backgroundColor: '#d1fae5', color: '#065f46' },  // green
  }

  return (
    <div style={styles.card}>

      {/* ── Top row: title + status badge ── */}
      <div style={styles.topRow}>
        <h3 style={styles.title}>{task.title}</h3>
        <span style={{ ...styles.badge, ...statusColor[task.status] }}>
          {task.status}
        </span>
      </div>

      {/* ── Description (only show if exists) ── */}
      {task.description && (
        <p style={styles.description}>{task.description}</p>
      )}

      {/* ── Bottom row: date + action buttons ── */}
      <div style={styles.bottomRow}>
        <span style={styles.date}>
          {new Date(task.createdAt).toLocaleDateString()}
          {/* converts "2024-07-01T..." to "7/1/2024" */}
        </span>

        <div style={styles.buttons}>
          <button
            style={styles.editBtn}
            onClick={() => onEdit(task)}
            // pass the full task object to onEdit
          >
            Edit
          </button>
          <button
            style={styles.deleteBtn}
            onClick={() => onDelete(task._id)}
            // pass only the id to onDelete
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

const styles = {
  card:        { backgroundColor: 'white', padding: '16px 20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', borderLeft: '4px solid #4f46e5' },
  topRow:      { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' },
  title:       { margin: 0, fontSize: '17px', fontWeight: '600', color: '#1a1a2e' },
  badge:       { padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600', whiteSpace: 'nowrap' },
  description: { color: '#666', fontSize: '14px', margin: '0 0 12px' },
  bottomRow:   { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' },
  date:        { color: '#aaa', fontSize: '13px' },
  buttons:     { display: 'flex', gap: '8px' },
  editBtn:     { padding: '6px 14px', backgroundColor: '#f0f0ff', color: '#4f46e5', border: '1px solid #c7d2fe', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '500' },
  deleteBtn:   { padding: '6px 14px', backgroundColor: '#fff0f0', color: '#dc2626', border: '1px solid #fecaca', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '500' }
}

export default TaskCard
