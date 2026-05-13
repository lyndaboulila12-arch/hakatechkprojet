import { createContext, useState } from 'react'

export const AppContext = createContext(null)

const initialClients = [
  {
    id: 'c1',
    name: 'Rachid El Amrani',
    phone: '0598765432',
    whatsapp: '+21698765432',
    email: 'rachid.elamrani@example.com',
    address: 'Tunis, Tunisie',
    createdAt: '11/05/2026',
  },
]

const initialMachines = [
  {
    id: 'm1',
    tracking: 'HT-01846',
    clientId: 'c1',
    type: 'PC portable',
    brand: 'Dell',
    model: 'Latitude 5400',
    serial: 'DL123456',
    accessories: 'Chargeur',
    issue: 'Écran ne s’allume plus',
    visualState: 'Rayures sur le capot',
    status: 'Diagnostic en cours',
    estimatedPrice: 180,
    finalPrice: null,
    depositDate: '09/05/2026',
    deliveryDate: '',
    note: 'Test disque dur et température en cours.',
    urgent: true,
  },
]

const initialMessages = [
  {
    id: 'w1',
    author: 'Assistant',
    text: 'Bonjour et bienvenue chez HakaTech. Je suis l’assistant automatique de HakaTech. Comment puis-je vous aider ?',
    time: '09:00',
    role: 'assistant',
  },
]

const initialCannedReplies = [
  {
    id: 'r1',
    question: 'Quels sont vos horaires ?',
    answer: 'Nous sommes ouverts du lundi au samedi, de 9h à 18h30. Fermé le dimanche.',
  },
  {
    id: 'r2',
    question: 'Où se trouve HakaTech ?',
    answer: 'HakaTech est située à Tunis, avenue Habib Bourguiba. Nous vous attendons en boutique ou appelez-nous pour un rendez-vous.',
  },
  {
    id: 'r3',
    question: 'Combien coûte un diagnostic ?',
    answer: 'Le diagnostic coûte 35 DT. Il est offert si vous confiez la réparation à HakaTech.',
  },
  {
    id: 'r4',
    question: 'Est-ce que vous faites la réparation à domicile ?',
    answer: 'Oui, nous proposons une intervention à domicile à Tunis et ses environs selon la disponibilité.',
  },
]

const initialCallLogs = []

function getCurrentTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function createTrackingCode() {
  return `HT-${Math.floor(10000 + Math.random() * 90000)}`
}

export function AppProvider({ children }) {
  const [clients, setClients] = useState(initialClients)
  const [machines, setMachines] = useState(initialMachines)
  const [messages, setMessages] = useState(initialMessages)
  const [callLogs, setCallLogs] = useState(initialCallLogs)
  const [reminders, setReminders] = useState([])
  const [cannedReplies, setCannedReplies] = useState(initialCannedReplies)
  const [notification, setNotification] = useState(null)

  const notify = (message) => {
    setNotification(message)
    window.clearTimeout(window.__notificationTimeout)
    window.__notificationTimeout = window.setTimeout(() => {
      setNotification(null)
    }, 3000)
  }

  const findMachineByCode = (code) => {
    const normalized = code.trim().toUpperCase()
    return machines.find((machine) => machine.tracking === normalized)
  }

  const findClientByPhone = (phone) => {
    const normalized = phone.replace(/\s+/g, '')
    return clients.find((client) => client.phone.replace(/\s+/g, '') === normalized)
  }

  const createRepairRequest = (form) => {
    const existingClient = findClientByPhone(form.phone)
    const clientId = existingClient ? existingClient.id : `c${clients.length + 1}`

    if (!existingClient) {
      setClients((current) => [
        ...current,
        {
          id: clientId,
          name: form.fullName,
          phone: form.phone,
          whatsapp: form.phone,
          email: `${form.fullName.toLowerCase().replace(/\s+/g, '.')}@example.com`,
          address: 'Adresse non renseignée',
          createdAt: getCurrentTime(),
        },
      ])
    }

    const newMachine = {
      id: `m${machines.length + 1}`,
      tracking: createTrackingCode(),
      clientId,
      type: form.deviceType,
      brand: form.brand,
      model: form.model,
      serial: form.serial,
      accessories: form.accessories,
      issue: form.issue,
      visualState: 'À vérifier',
      status: 'Réceptionné',
      estimatedPrice: null,
      finalPrice: null,
      depositDate: getCurrentTime(),
      deliveryDate: '',
      note: form.note,
      urgency: form.urgency === 'Urgent',
      pickup: form.pickup,
    }

    setMachines((current) => [newMachine, ...current])
    setMessages((current) => [
      ...current,
      {
        id: `w${Date.now()}`,
        author: 'Assistant',
        text: `Merci, votre demande a bien été reçue. Le code de suivi est ${newMachine.tracking}. Nous vous contacterons bientôt pour la suite.`,
        time: getCurrentTime(),
        role: 'assistant',
      },
    ])
    notify(`Demande créée (${newMachine.tracking})`)

    return newMachine
  }

  const updateMachineStatus = (id, updates) => {
    setMachines((current) =>
      current.map((machine) =>
        machine.id === id ? { ...machine, ...updates } : machine,
      ),
    )
  }

  const logTelephoneCall = (entry) => {
    const logEntry = { id: `log${Date.now()}`, time: getCurrentTime(), ...entry }
    setCallLogs((current) => [logEntry, ...current])
    notify('Appel téléphonique enregistré')
    return logEntry
  }

  const scheduleReminder = (reminder) => {
    setReminders((current) => [
      { id: `reminder${Date.now()}`, date: reminder.date || 'Automatique', ...reminder },
      ...current,
    ])
    notify('Rappel programmé')
  }

  const updateCannedReply = (id, answer) => {
    setCannedReplies((current) =>
      current.map((reply) =>
        reply.id === id ? { ...reply, answer } : reply,
      ),
    )
  }

  const addWhatsAppMessage = (message) => {
    setMessages((current) => [...current, message])
  }

  const createAutomatedReply = (text) => {
    const normalized = text.toLowerCase()
    const codeMatch = normalized.match(/ht-\d{5}/i)

    if (/suivi/.test(normalized) && codeMatch) {
      const machine = findMachineByCode(codeMatch[0])
      return machine
        ? `Votre machine : ${machine.type} ${machine.brand} ${machine.model}\nStatut actuel : ${machine.status}\nDernière mise à jour : ${machine.depositDate}\nRemarque : ${machine.note}\nNous vous informerons dès qu’une nouvelle étape sera validée.`
        : `Je n’ai pas trouvé de dossier avec ce code. Veuillez vérifier le code de suivi.`
    }

    if (codeMatch) {
      const machine = findMachineByCode(codeMatch[0])
      return machine
        ? `Votre machine : ${machine.type} ${machine.brand} ${machine.model}\nStatut actuel : ${machine.status}\nDernière mise à jour : ${machine.depositDate}\nRemarque : ${machine.note}`
        : `Code de suivi introuvable. Veuillez vérifier et réessayer.`
    }

    if (/nouvelle|réparation|depose|déposer/.test(normalized)) {
      return 'Pour déposer une nouvelle machine, merci de remplir le formulaire de demande de réparation disponible dans l’interface. Je peux également vous guider si vous le souhaitez.'
    }

    if (/horaire/.test(normalized)) {
      return 'Nous sommes ouverts du lundi au samedi, de 9h à 18h.'
    }

    if (/adresse/.test(normalized)) {
      return 'HakaTech est située à Casablanca, boulevard Zerktouni. Nous vous accueillons en boutique.'
    }

    if (/prix|diagnostic/.test(normalized)) {
      return 'Le diagnostic coûte 120 DH. Il est offert si vous confiez la réparation à HakaTech.'
    }

    if (/domicile/.test(normalized)) {
      return 'Oui, nous proposons la réparation à domicile selon la disponibilité et l’urgence du dossier.'
    }

    if (/(technicien|humain|assistant)/.test(normalized)) {
      return 'Je vais transmettre votre demande vers un technicien dès que possible. Un message vous sera envoyé sous peu.'
    }

    return 'Je suis là pour vous aider. Vous pouvez demander : suivi de réparation, nouvelle demande, horaires, adresse, prix ou parler avec un technicien.'
  }

  const sendWhatsAppMessage = async (text) => {
    const customerMessage = {
      id: `w${Date.now()}`,
      author: 'Client',
      text,
      time: getCurrentTime(),
      role: 'customer',
    }
    addWhatsAppMessage(customerMessage)

    const assistantReply = {
      id: `w${Date.now() + 1}`,
      author: 'Assistant',
      text: createAutomatedReply(text),
      time: getCurrentTime(),
      role: 'assistant',
    }

    window.setTimeout(() => {
      addWhatsAppMessage(assistantReply)
    }, 600)
  }

  return (
    <AppContext.Provider
      value={{
        clients,
        machines,
        messages,
        callLogs,
        cannedReplies,
        notification,
        notify,
        findMachineByCode,
        createRepairRequest,
        updateMachineStatus,
        logTelephoneCall,
        scheduleReminder,
        reminders,
        sendWhatsAppMessage,
        updateCannedReply,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
