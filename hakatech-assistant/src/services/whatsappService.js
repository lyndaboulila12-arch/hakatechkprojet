export function fetchWhatsAppMessages() {
  return Promise.resolve([
    {
      id: '1',
      author: 'Customer',
      text: 'Bonjour, j’ai besoin d’aide avec ma commande.',
      time: '09:42',
    },
    {
      id: '2',
      author: 'Agent',
      text: 'Bonjour ! Je vérifie cela tout de suite.',
      time: '09:43',
    },
  ])
}

export function sendWhatsAppMessage(text) {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        id: `${Date.now()}`,
        author: 'Agent',
        text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      })
    }, 400)
  })
}
