import { useState } from 'react'
import { fetchCallHistory, startTelephoneCall, endTelephoneCall } from '../services/telephoneService'

export default function useTelephone() {
  const [calls, setCalls] = useState(() => fetchCallHistory())
  const [activeCall, setActiveCall] = useState(null)
  const [loading, setLoading] = useState(false)

  const startCall = async () => {
    setLoading(true)
    const call = await startTelephoneCall()
    setActiveCall(call)
    setCalls((existing) => [call, ...existing])
    setLoading(false)
  }

  const endCall = async () => {
    if (!activeCall) return
    setLoading(true)
    const ended = await endTelephoneCall(activeCall.id)
    setCalls((existing) => existing.map((call) => (call.id === ended.id ? ended : call)))
    setActiveCall(null)
    setLoading(false)
  }

  return {
    calls,
    activeCall,
    loading,
    startCall,
    endCall,
  }
}
