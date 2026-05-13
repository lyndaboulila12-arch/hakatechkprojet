import CallList from './CallList'
import CallControls from './CallControls'
import useTelephone from '../../hooks/useTelephone'

function TelephonePanel() {
  const { calls, activeCall, loading, startCall, endCall } = useTelephone()

  return (
    <section className="panel card-panel">
      <h3>Telephone support</h3>
      <CallControls activeCall={activeCall} onStart={startCall} onEnd={endCall} loading={loading} />
      <CallList calls={calls} />
    </section>
  )
}

export default TelephonePanel
