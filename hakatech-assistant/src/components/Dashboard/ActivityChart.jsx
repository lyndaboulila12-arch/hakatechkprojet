function ActivityChart() {
  const activity = [
    { label: 'Messages', value: 64 },
    { label: 'Calls', value: 34 },
    { label: 'Tasks', value: 28 },
    { label: 'Alerts', value: 18 },
  ]

  return (
    <section className="activity-chart">
      <h3>Activity overview</h3>
      <div className="activity-bars">
        {activity.map((item) => (
          <div key={item.label} className="activity-row">
            <span>{item.label}</span>
            <div className="activity-bar">
              <div className="activity-fill" style={{ width: `${item.value}%` }} />
            </div>
            <strong>{item.value}%</strong>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ActivityChart
