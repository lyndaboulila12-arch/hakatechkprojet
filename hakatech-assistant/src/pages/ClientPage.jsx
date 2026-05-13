import { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import RepairRequestForm from '../components/Common/RepairRequestForm'

const faqItems = [
  { question: 'Quels sont vos horaires ?', answer: 'Ouvert du lundi au samedi, de 9h à 18h.' },
  { question: 'Où se trouve HakaTech ?', answer: 'Casablanca, boulevard Zerktouni.' },
  { question: 'Combien coûte un diagnostic ?', answer: '120 DH, offert si la réparation est confiée à HakaTech.' },
  { question: 'Faites-vous la réparation à domicile ?', answer: 'Oui, selon la disponibilité et l’urgence.' },
]

function ClientPage() {
  const { sendWhatsAppMessage, findMachineByCode, createRepairRequest, messages } = useContext(AppContext)
  const [trackCode, setTrackCode] = useState('HT-01846')
  const [trackResult, setTrackResult] = useState('')
  const [showRequestForm, setShowRequestForm] = useState(false)

  const handleTrack = (event) => {
    event.preventDefault()
    const machine = findMachineByCode(trackCode)
    if (!machine) {
      setTrackResult('Code introuvable. Veuillez vérifier votre code et réessayer.')
      return
    }
    setTrackResult(`Votre machine : ${machine.type} ${machine.brand} ${machine.model}. Statut : ${machine.status}. Dernière mise à jour : ${machine.depositDate}. Remarque : ${machine.note}`)
  }

  const handleRequestSubmit = (form) => {
    createRepairRequest(form)
    setShowRequestForm(false)
    setTrackResult(`Demande créée, code de suivi envoyé en WhatsApp.`)
  }

  const handleFaq = (question) => {
    sendWhatsAppMessage(question)
  }

  return (
    <section className="page-section client-page">
      <div className="page-heading">
        <h2>Espace client</h2>
        <p>Suivez votre réparation, déposez une nouvelle machine et consultez les réponses rapides.</p>
      </div>

      <div className="client-grid">
        <div className="card-panel">
          <h3>Suivi de réparation</h3>
          <form className="inline-form" onSubmit={handleTrack}>
            <input
              value={trackCode}
              onChange={(event) => setTrackCode(event.target.value)}
              placeholder="HT-01846"
              required
            />
            <button type="submit">Vérifier</button>
          </form>
          {trackResult && <div className="client-result">{trackResult}</div>}
        </div>

        <div className="card-panel">
          <h3>Nouvelle demande</h3>
          <p>Déposez une nouvelle machine en quelques clics.</p>
          <button type="button" onClick={() => setShowRequestForm((value) => !value)}>
            {showRequestForm ? 'Fermer le formulaire' : 'Déposer une machine'}
          </button>
          {showRequestForm && <RepairRequestForm onSubmit={handleRequestSubmit} onCancel={() => setShowRequestForm(false)} />}
        </div>

        <div className="card-panel faq-panel">
          <h3>Questions fréquentes</h3>
          <ul>
            {faqItems.map((item) => (
              <li key={item.question}>
                <button type="button" onClick={() => handleFaq(item.question)}>{item.question}</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="card-panel chat-preview">
          <h3>Historique WhatsApp</h3>
          <div className="message-list compact">
            {messages.slice(-4).map((message) => (
              <div key={message.id} className={`message-item ${message.role === 'assistant' ? 'assistant' : ''}`}>
                <div className="message-meta">
                  <strong>{message.author}</strong>
                  <span>{message.time}</span>
                </div>
                <p>{message.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ClientPage
