import { useEffect, useState } from 'react'
import { fetchWhatsAppMessages, sendWhatsAppMessage } from '../services/whatsappService'

export default function useWhatsApp() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    fetchWhatsAppMessages().then((initial) => {
      setMessages(initial)
      setLoading(false)
    })
  }, [])

  const sendMessage = async (text) => {
    setLoading(true)
    const newMessage = await sendWhatsAppMessage(text)
    setMessages((current) => [...current, newMessage])
    setLoading(false)
  }

  return {
    messages,
    loading,
    sendMessage,
  }
}
