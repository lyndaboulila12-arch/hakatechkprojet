import { useContext, useMemo } from 'react'
import { AppContext } from '../context/AppContext'
import StatsCard from '../components/Dashboard/StatsCard'
import ActivityChart from '../components/Dashboard/ActivityChart'

function Dashboard() {
  const { machines, clients, callLogs } = useContext(AppContext)

  const stats = useMemo(() => {
    const statusCount = machines.reduce(
      (acc, machine) => {
        acc[machine.status] = (acc[machine.status] || 0) + 1
        return acc
      },
      {},
    )

    return {
      reception: statusCount['Réceptionné'] || 0,
      diagnostic: statusCount['Diagnostic en cours'] || 0,
      ready: (statusCount['Prêt à livrer'] || 0) + (statusCount['Réparé'] || 0),
      delivered: statusCount['Livré'] || 0,
      quotes: statusCount['Devis envoyé'] || 0,
      clients: clients.length,
      callbacks: callLogs.length,
      urgent: machines.filter((machine) => machine.urgent).length,
    }
  }, [machines, clients, callLogs])

  return (
    <section className="page-section">
      <div className="page-heading">
        <h2>Tableau de bord</h2>
        <p>Vue globale des dossiers, des réparations et des notifications urgentes.</p>
      </div>

      <div className="stats-grid">
        <StatsCard title="Machines réceptionnées" value={stats.reception} description="Dossiers récemment enregistrés." />
        <StatsCard title="Diagnostic en cours" value={stats.diagnostic} description="Machines en phase d’analyse." />
        <StatsCard title="Prêtes" value={stats.ready} description="Machines prêtes à être restituées." />
      </div>

      <div className="stats-grid">
        <StatsCard title="Livrées" value={stats.delivered} description="Machines déjà retournées aux clients." />
        <StatsCard title="Devis en attente" value={stats.quotes} description="Dossiers qui attendent la validation client." />
        <StatsCard title="Clients à rappeler" value={stats.callbacks} description="Appels à traiter ou demandes en attente." />
      </div>

      <ActivityChart />

      <section className="table-section">
        <div className="table-header">
          <h3>Derniers dossiers</h3>
          <p>Suivi des machines les plus récentes et états actuels.</p>
        </div>
        <div className="table-scroll">
          <table className="machine-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Client</th>
                <th>Appareil</th>
                <th>Statut</th>
                <th>Date dépôt</th>
              </tr>
            </thead>
            <tbody>
              {machines.slice(0, 6).map((machine) => (
                <tr key={machine.id}>
                  <td>{machine.tracking}</td>
                  <td>{clients.find((client) => client.id === machine.clientId)?.name ?? 'Inconnu'}</td>
                  <td>{`${machine.type} ${machine.brand}`}</td>
                  <td>
                    <span className={`badge status-${machine.status.replace(/\s+/g, '-').toLowerCase()}`}>
                      {machine.status}
                    </span>
                  </td>
                  <td>{machine.depositDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  )
}

export default Dashboard
