import WhatsAppPanel from '../components/WhatsApp/WhatsAppPanel'

function WhatsAppPage() {
  return (
    <section className="page-section">
      <div className="page-heading">
        <h2>WhatsApp</h2>
        <p>Manage incoming messages and keep conversations on track.</p>
      </div>
      <WhatsAppPanel />
    </section>
  )
}

export default WhatsAppPage
