const initialHistory = [
  {
    id: 'c1',
    contact: 'Service client',
    status: 'Ended',
    time: '08:15',
  },
  {
    id: 'c2',
    contact: 'Retours',
    status: 'Ended',
    time: '07:55',
  },
]

export function fetchCallHistory() {
  return initialHistory
}

export function startTelephoneCall() {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        id: `${Date.now()}`,
        contact: 'Client VIP',
        status: 'In progress',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      })
    }, 500)
  })
}

export function endTelephoneCall(callId) {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        id: callId,
        contact: 'Client VIP',
        status: 'Ended',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      })
    }, 400)
  })
}
