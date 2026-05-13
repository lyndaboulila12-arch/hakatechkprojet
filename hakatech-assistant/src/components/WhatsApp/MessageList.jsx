function MessageList({ messages }) {
  return (
    <div className="message-list">
      {messages.length === 0 ? (
        <p className="empty-state">Aucun message pour le moment.</p>
      ) : (
        messages.map((message) => (
          <div key={message.id} className={`message-item ${message.role === 'assistant' ? 'assistant' : ''}`}>
            <div className="message-meta">
              <strong>{message.author}</strong>
              <span>{message.time}</span>
            </div>
            <p>{message.text}</p>
          </div>
        ))
      )}
    </div>
  )
}

export default MessageList
