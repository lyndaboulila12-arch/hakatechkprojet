import { useState } from 'react'

const deviceTypes = [
  'PC portable',
  'PC bureau',
  'Imprimante',
  'Console',
  'Onduleur',
  'Réseau',
  'Autre',
]

function RepairRequestForm({ onSubmit, onCancel, submitLabel = 'Envoyer la demande' }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    deviceType: 'PC portable',
    brand: '',
    model: '',
    serial: '',
    issue: '',
    accessories: '',
    urgency: 'Normal',
    pickup: 'Dépôt en boutique',
    note: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(form)
  }

  return (
    <form className="repair-form" onSubmit={handleSubmit}>
      <div className="repair-form-grid">
        <label>
          Nom et prénom
          <input name="fullName" value={form.fullName} onChange={handleChange} required />
        </label>
        <label>
          Téléphone
          <input name="phone" value={form.phone} onChange={handleChange} required />
        </label>
        <label>
          Type d’appareil
          <select name="deviceType" value={form.deviceType} onChange={handleChange}>
            {deviceTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label>
          Marque
          <input name="brand" value={form.brand} onChange={handleChange} required />
        </label>
        <label>
          Modèle
          <input name="model" value={form.model} onChange={handleChange} required />
        </label>
        <label>
          Numéro de série
          <input name="serial" value={form.serial} onChange={handleChange} />
        </label>
        <label>
          Problème déclaré
          <textarea name="issue" value={form.issue} onChange={handleChange} rows="3" required />
        </label>
        <label>
          Accessoires déposés
          <input name="accessories" value={form.accessories} onChange={handleChange} />
        </label>
        <label>
          Urgence
          <select name="urgency" value={form.urgency} onChange={handleChange}>
            <option>Normal</option>
            <option>Urgent</option>
          </select>
        </label>
        <label>
          Dépôt / déplacement
          <select name="pickup" value={form.pickup} onChange={handleChange}>
            <option>Dépôt en boutique</option>
            <option>Réparation à domicile</option>
          </select>
        </label>
      </div>

      <label>
        Notes complémentaires
        <textarea name="note" value={form.note} onChange={handleChange} rows="3" />
      </label>

      <div className="repair-form-actions">
        <button type="submit">{submitLabel}</button>
        {onCancel && (
          <button type="button" className="secondary" onClick={onCancel}>
            Annuler
          </button>
        )}
      </div>
    </form>
  )
}

export default RepairRequestForm
