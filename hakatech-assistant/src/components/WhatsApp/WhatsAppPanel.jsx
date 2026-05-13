import { useContext, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import MessageList from './MessageList'
import MessageInput from './MessageInput'
import RepairRequestForm from '../Common/RepairRequestForm'

const quickActions = [
  { label: 'Suivi de réparation', text: 'Je souhaite suivre ma réparation' },
  { label: 'Nouvelle demande', text: 'Je veux déposer une nouvelle machine' },
  { label: 'Horaires', text: 'Quels sont vos horaires ?' },
  { label: 'Adresse', text: 'Où se trouve HakaTech ?' },
  { label: 'Prix diagnostic', text: 'Combien coûte un diagnostic ?' },
]

function WhatsAppPanel() {
  const { messages, sendWhatsAppMessage, createRepairRequest } = useContext(AppContext)
  const [showForm, setShowForm] = useState(false)
  const [successMessage, setSuccessMessage] = useState(null)

  const handleSend = (text) => {
    setSuccessMessage(null)
    sendWhatsAppMessage(text)
  }

  const handleAction = (text) => {
    handleSend(text)
  }

  const handleCreateRequest = (form) => {
    const machine = createRepairRequest(form)
    setSuccessMessage(`Demande créée avec succès. Code de suivi : ${machine.tracking}`)
    setShowForm(false)
  }

  return (
    <section className="panel card-panel whatsapp-panel">
      <div className="panel-header">
        <div>
          <h3>WhatsApp Assistant</h3>
          <p>Répondez aux clients et gérez les demandes de réparation automatiquement.</p>
        </div>
        <button type="button" onClick={() => setShowForm((value) => !value)}>
          {showForm ? 'Fermer le formulaire' : 'Nouvelle demande de réparation'}
        </button>
      </div>

      {showForm && (
        <div className="whatsapp-form-panel">
          <RepairRequestForm onSubmit={handleCreateRequest} onCancel={() => setShowForm(false)} submitLabel="Créer la demande" />
          {successMessage && <div className="form-success">{successMessage}</div>}
        </div>
      )}

      <div className="chat-actions">
        {quickActions.map((action) => (
          <button key={action.text} type="button" onClick={() => handleAction(action.text)}>
            {action.label}
          </button>
        ))}
      </div>

      <div className="chat-panel">
        <MessageList messages={messages} />
      </div>

      <MessageInput onSend={handleSend} placeholder="Écrire un message client..." />
    </section>
  )
}

export default WhatsAppPanel
