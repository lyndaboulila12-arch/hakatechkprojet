import { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'

function Settings() {
  const { cannedReplies, updateCannedReply } = useContext(AppContext)
  const [drafts, setDrafts] = useState(cannedReplies)

  const handleAnswerChange = (id, value) => {
    setDrafts((current) =>
      current.map((reply) =>
        reply.id === id ? { ...reply, answer: value } : reply,
      ),
    )
  }

  const handleSave = (id) => {
    const reply = drafts.find((item) => item.id === id)
    if (reply) {
      updateCannedReply(id, reply.answer)
    }
  }

  return (
    <section className="page-section settings-page">
      <div className="page-heading">
        <h2>Paramètres</h2>
        <p>Gérez les réponses automatiques et adaptez l’assistant HakaTech.</p>
      </div>

      <div className="settings-grid">
        {drafts.map((reply) => (
          <div key={reply.id} className="settings-card">
            <h3>{reply.question}</h3>
            <textarea
              value={reply.answer}
              onChange={(event) => handleAnswerChange(reply.id, event.target.value)}
              rows="4"
            />
            <button type="button" onClick={() => handleSave(reply.id)}>
              Enregistrer
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Settings
