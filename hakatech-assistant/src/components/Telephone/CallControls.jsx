function CallControls({ activeCall, onStart, onEnd, loading }) {
  return (
    <div className="call-controls">
      <div className="call-status">
        <span>Status</span>
        <strong>{activeCall ? 'In progress' : 'Idle'}</strong>
      </div>
      <div className="call-buttons">
        <button type="button" onClick={onStart} disabled={loading || !!activeCall}>
          Start call
        </button>
        <button type="button" onClick={onEnd} disabled={loading || !activeCall}>
          End call
        </button>
      </div>
    </div>
  )
}

export default CallControls
