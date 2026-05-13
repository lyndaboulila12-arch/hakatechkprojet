import { useContext, useEffect, useState } from 'react'
import jsPDF from 'jspdf'
import { AppContext } from '../context/AppContext'
import RepairRequestForm from '../components/Common/RepairRequestForm'

const translations = {
  fr: {
    title: 'Répondeur téléphonique',
    subtitle: 'SVI court et clair, saisie de code, transfert humain, enregistrement et reçu.',
    menu:
      'Bienvenue chez HakaTech. Pour suivre une réparation, tapez 1. Pour déposer une nouvelle machine, tapez 2. Pour connaître nos horaires et adresse, tapez 3. Pour parler avec un technicien, tapez 4.',
    options: ['1 - Suivi réparation', '2 - Nouvelle demande', '3 - Horaires / Adresse', '4 - Technicien'],
    trackPrompt: 'Veuillez entrer votre code de suivi.',
    info:
      'Nos horaires : lun-sam 9h-18h30, adresse : Tunis, avenue Habib Bourguiba.',
    transfer: 'Transfert vers un technicien. Enregistrement vocal disponible si activé.',
    recordingAvailable: 'Enregistrement vocal disponible',
    reminderLabel: 'Planifier un rappel automatique',
    receiptTitle: 'Générer un bon de réception',
    receiptLabel: 'Code de suivi généré',
    receiptButton: 'Télécharger le reçu PDF',
    paymentLabel: 'Paiement acompte',
    signatureLabel: 'Signature client',
    reminderButton: 'Programmer le rappel',
    reminderSuccess: 'Rappel programmé avec succès.',
    noMachineFound: 'Code introuvable. Veuillez vérifier votre code HT-xxxxx et réessayer.',
    trackSuccess:
      'Votre machine est en cours de traitement. Vous recevrez une mise à jour bientôt. Une notification automtatique est planifiée.',
  },
  ar: {
    title: 'المجيب الآلي الهاتفي',
    subtitle: 'نظام SVI قصير وواضح، إدخال الكود، تحويل لإنسان، تسجيل وإيصال.',
    menu:
      'مرحبا في HakaTech. لمتابعة الإصلاح اضغط 1. لتسليم جهاز جديد اضغط 2. لمعرفة الساعات والعنوان اضغط 3. للتحدث مع فني اضغط 4.',
    options: ['1 - متابعة الإصلاح', '2 - طلب جديد', '3 - الساعات / العنوان', '4 - فني'],
    trackPrompt: 'رجاءً أدخل رمز المتابعة.',
    info:
      'ساعات العمل: من الإثنين إلى السبت من 9 صباحاً إلى 6:30 مساءً. العنوان: تونس، شارع الحبيب بورقيبة.',
    transfer: 'جارٍ تحويلك إلى فني. التسجيل الصوتي متاح إذا تم تفعيله.',
    recordingAvailable: 'التسجيل الصوتي متاح',
    reminderLabel: 'جدولة تذكير تلقائي',
    receiptTitle: 'إنشاء وصل استلام',
    receiptLabel: 'رمز المتابعة',
    receiptButton: 'تحميل الوصل بصيغة PDF',
    paymentLabel: 'دفع عربون',
    signatureLabel: 'توقيع الزبون',
    reminderButton: 'تعيين التذكير',
    reminderSuccess: 'تم جدولة التذكير بنجاح.',
    noMachineFound: 'الرمز غير موجود. راجع رمز HT-xxxxx وحاول مرة أخرى.',
    trackSuccess:
      'جهازك قيد المعالجة. سيتم إرسال تحديث قريباً. تم جدولة تذكير تلقائي.',
  },
}

function TelephonePage() {
  const { findMachineByCode, logTelephoneCall, callLogs, scheduleReminder, reminders } = useContext(AppContext)
  const [language, setLanguage] = useState('fr')
  const t = translations[language]
  const [stage, setStage] = useState('menu')
  const [currentCode, setCurrentCode] = useState('')
  const [menuMessage, setMenuMessage] = useState(t.menu)
  const [resultText, setResultText] = useState('')
  const [callInfo, setCallInfo] = useState({ name: '', phone: '', reason: '' })
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [recordingAvailable, setRecordingAvailable] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [receiptData, setReceiptData] = useState({ amount: 0, deposit: 0, signature: '' })
  const [reminderDate, setReminderDate] = useState('')
  const [reminderNote, setReminderNote] = useState('')

  useEffect(() => {
    setMenuMessage(t.menu)
  }, [language])

  useEffect(() => {
    if (!voiceEnabled || !('speechSynthesis' in window)) return
    const utterance = new SpeechSynthesisUtterance(menuMessage)
    utterance.lang = language === 'ar' ? 'ar-SA' : 'fr-FR'
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }, [menuMessage, voiceEnabled, language])

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage)
    setStage('menu')
    setMenuMessage(translations[newLanguage].menu)
    setResultText('')
  }

  const handleOption = (option) => {
    setResultText('')
    if (option === '1') {
      setStage('track')
      setMenuMessage(t.trackPrompt)
    }
    if (option === '2') {
      setStage('new-request')
      setShowForm(true)
      setMenuMessage(t.receiptTitle)
    }
    if (option === '3') {
      setStage('info')
      setMenuMessage(t.info)
    }
    if (option === '4') {
      setStage('transfer')
      setMenuMessage(t.transfer)
    }
  }

  const handleTrackSubmit = (event) => {
    event.preventDefault()
    const machine = findMachineByCode(currentCode)
    if (!machine) {
      setResultText(t.noMachineFound)
      return
    }
    setResultText(
      `${t.trackSuccess}\n${machine.type} ${machine.brand} ${machine.model} - ${machine.status}. Dernière mise à jour: ${machine.depositDate}. Note: ${machine.note}`,
    )
    scheduleReminder({
      name: `${machine.brand} ${machine.model}`,
      phone: machine.serial,
      note: 'Suivi automatique suite à la demande téléphonique',
      date: '',
    })
  }

  const handleLogCall = () => {
    logTelephoneCall({
      type: 'Transfert vers technicien',
      status: 'En attente',
      name: callInfo.name,
      phone: callInfo.phone,
      reason: callInfo.reason,
      recording: recordingAvailable ? 'Activé' : 'Non activé',
    })
    setResultText('Votre demande est enregistrée. Un technicien vous contactera bientôt.')
    setCallInfo({ name: '', phone: '', reason: '' })
  }

  const handleCreateRequest = (form) => {
    setResultText('Votre demande est enregistrée via le répondeur téléphonique.')
    setShowForm(false)
    setStage('menu')
    const newMachine = logTelephoneCall({
      type: 'Nouvelle demande',
      status: 'Enregistrée',
      name: form.fullName,
      phone: form.phone,
      reason: form.issue,
      recording: recordingAvailable ? 'Activé' : 'Non activé',
    })
    setReceiptData({ amount: 0, deposit: 0, signature: '' })
    return newMachine
  }

  const handleReceiptChange = (field, value) => {
    setReceiptData((prev) => ({ ...prev, [field]: value }))
  }

  const handleGenerateReceipt = () => {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' })
    doc.setFontSize(16)
    doc.text('Bon de réception HakaTech', 20, 20)
    doc.setFontSize(12)
    doc.text(`Code de suivi : ${currentCode || 'HT-xxxxx'}`, 20, 35)
    doc.text(`Nom : ${callInfo.name || 'Client'}`, 20, 45)
    doc.text(`Téléphone : ${callInfo.phone || '...'}`, 20, 55)
    doc.text(`Montant acompte : ${receiptData.deposit} DT`, 20, 65)
    doc.text(`Paiement : ${receiptData.amount} DT`, 20, 75)
    doc.text('Signature client :', 20, 95)
    doc.text(receiptData.signature || '___________________________', 20, 105)
    doc.text('Merci de votre confiance.', 20, 125)
    doc.save(`bon-de-reception-${currentCode || 'HT-xxxxx'}.pdf`)
    setResultText('Bon de réception généré et téléchargé.')
  }

  const handleScheduleReminder = () => {
    if (!reminderDate) return
    scheduleReminder({
      name: callInfo.name || 'Client',
      phone: callInfo.phone || 'Non renseigné',
      note: reminderNote || 'Rappel automatique',
      date: reminderDate,
    })
    setResultText(t.reminderSuccess)
    setReminderDate('')
    setReminderNote('')
  }

  return (
    <section className="page-section" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="page-heading">
        <h2>{t.title}</h2>
        <p>{t.subtitle}</p>
      </div>

      <div className="telephone-shell">
        <div className="phone-panel card-panel">
          <div className="phone-top-bar">
            <button type="button" onClick={() => handleLanguageChange('fr')} className={language === 'fr' ? 'active' : ''}>
              FR
            </button>
            <button type="button" onClick={() => handleLanguageChange('ar')} className={language === 'ar' ? 'active' : ''}>
              AR
            </button>
            <label className="voice-toggle">
              <input type="checkbox" checked={voiceEnabled} onChange={() => setVoiceEnabled(!voiceEnabled)} />
              Guide vocal
            </label>
          </div>

          <h3>{language === 'ar' ? 'القائمة الصوتية' : 'Menu vocal'}</h3>
          <p className="menu-message">{menuMessage}</p>

          <div className="phone-buttons">
            {t.options.map((label, index) => (
              <button key={label} type="button" onClick={() => handleOption(String(index + 1))}>
                {label}
              </button>
            ))}
          </div>

          {stage === 'track' && (
            <form className="phone-form" onSubmit={handleTrackSubmit}>
              <label>
                {language === 'ar' ? 'رمز المتابعة' : 'Code de suivi'}
                <input
                  value={currentCode}
                  onChange={(event) => setCurrentCode(event.target.value)}
                  placeholder="HT-01846"
                  required
                />
              </label>
              <button type="submit">{language === 'ar' ? 'تحقق' : 'Valider'}</button>
            </form>
          )}

          {stage === 'transfer' && (
            <div className="phone-form">
              <label>
                {language === 'ar' ? 'الاسم' : 'Nom'}
                <input
                  value={callInfo.name}
                  onChange={(event) => setCallInfo((prev) => ({ ...prev, name: event.target.value }))}
                  required
                />
              </label>
              <label>
                {language === 'ar' ? 'الهاتف' : 'Téléphone'}
                <input
                  value={callInfo.phone}
                  onChange={(event) => setCallInfo((prev) => ({ ...prev, phone: event.target.value }))}
                  required
                />
              </label>
              <label>
                {language === 'ar' ? 'سبب الاتصال' : 'Motif de l’appel'}
                <textarea
                  value={callInfo.reason}
                  onChange={(event) => setCallInfo((prev) => ({ ...prev, reason: event.target.value }))}
                  rows="3"
                  required
                />
              </label>
              <label className="recording-checkbox">
                <input
                  type="checkbox"
                  checked={recordingAvailable}
                  onChange={() => setRecordingAvailable((prev) => !prev)}
                />
                {t.recordingAvailable}
              </label>
              <button type="button" onClick={handleLogCall}>
                {language === 'ar' ? 'تسجيل الاتصال' : 'Enregistrer l’appel'}
              </button>
            </div>
          )}

          {stage === 'new-request' && (
            <div>
              <RepairRequestForm onSubmit={handleCreateRequest} submitLabel={language === 'ar' ? 'تأكيد الطلب' : 'Enregistrer la demande'} />
              <div className="receipt-panel">
                <h4>{t.receiptTitle}</h4>
                <label>
                  {t.paymentLabel}
                  <input
                    type="number"
                    value={receiptData.deposit}
                    onChange={(event) => handleReceiptChange('deposit', event.target.value)}
                  />
                </label>
                <label>
                  {language === 'ar' ? 'المبلغ' : 'Montant total'}
                  <input
                    type="number"
                    value={receiptData.amount}
                    onChange={(event) => handleReceiptChange('amount', event.target.value)}
                  />
                </label>
                <label>
                  {t.signatureLabel}
                  <input
                    type="text"
                    value={receiptData.signature}
                    onChange={(event) => handleReceiptChange('signature', event.target.value)}
                    placeholder={language === 'ar' ? 'توقيع العميل' : 'Signature client'}
                  />
                </label>
                <button type="button" onClick={handleGenerateReceipt}>
                  {t.receiptButton}
                </button>
              </div>
            </div>
          )}

          {stage === 'info' && (
            <div className="phone-form">
              <p>{menuMessage}</p>
            </div>
          )}

          <div className="reminder-panel card-panel">
            <h4>{t.reminderLabel}</h4>
            <label>
              {language === 'ar' ? 'تاريخ ووقت التذكير' : 'Date et heure du rappel'}
              <input type="datetime-local" value={reminderDate} onChange={(event) => setReminderDate(event.target.value)} />
            </label>
            <label>
              {language === 'ar' ? 'ملاحظة' : 'Note'}
              <input
                type="text"
                value={reminderNote}
                onChange={(event) => setReminderNote(event.target.value)}
                placeholder={language === 'ar' ? 'أدخل ملاحظة التذكير' : 'Entrer une note de rappel'}
              />
            </label>
            <button type="button" onClick={handleScheduleReminder}>
              {t.reminderButton}
            </button>
          </div>

          {resultText && <div className="phone-result">{resultText}</div>}
        </div>

        <div className="call-log-panel card-panel">
          <h3>{language === 'ar' ? 'سجل المكالمات' : 'Historique des appels'}</h3>
          {callLogs.length === 0 ? (
            <p className="empty-state">{language === 'ar' ? 'لا يوجد مكالمات مسجلة.' : 'Aucun appel enregistré pour le moment.'}</p>
          ) : (
            <ul>
              {callLogs.slice(0, 6).map((entry) => (
                <li key={entry.id}>
                  <strong>{entry.type}</strong>
                  <span>{entry.time}</span>
                  <p>{entry.name} - {entry.phone}</p>
                  <small>{entry.reason}</small>
                  {entry.recording && <div className="recording-label">{language === 'ar' ? 'تسجيل:' : 'Enregistrement:'} {entry.recording}</div>}
                </li>
              ))}
            </ul>
          )}

          <div className="reminder-list">
            <h4>{language === 'ar' ? 'التذكيرات' : 'Rappels programmés'}</h4>
            {reminders.length === 0 ? (
              <p>{language === 'ar' ? 'لا توجد تذكيرات.' : 'Aucun rappel programmé.'}</p>
            ) : (
              <ul>
                {reminders.slice(0, 5).map((reminder) => (
                  <li key={reminder.id}>
                    <strong>{reminder.name}</strong>
                    <span>{reminder.date || 'Automatique'}</span>
                    <p>{reminder.note}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TelephonePage
