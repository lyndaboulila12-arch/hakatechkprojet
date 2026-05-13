export default function SmartPharmaPage() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>SmartPharma - Gestion Pharmaceutique</h1>
        <p>Gestion de l'inventaire et des alertes d'expiration</p>
      </div>

      <div style={{
        width: '100%',
        height: 'calc(100vh - 200px)',
        border: 'none',
        borderRadius: '8px',
        overflow: 'hidden',
      }}>
        <iframe
          src="http://localhost:5000"
          title="SmartPharma"
          style={{
            width: '100%',
            height: '100%',
            border: 'none',
          }}
        />
      </div>
    </div>
  )
}
