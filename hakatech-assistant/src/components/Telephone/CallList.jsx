function CallList({ calls }) {
  return (
    <div className="call-list">
      <h4>Recent call history</h4>
      {calls.length === 0 ? (
        <p className="empty-state">No calls have started yet.</p>
      ) : (
        <ul>
          {calls.map((call) => (
            <li key={call.id} className="call-item">
              <span>{call.contact}</span>
              <strong>{call.status}</strong>
              <small>{call.time}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default CallList
