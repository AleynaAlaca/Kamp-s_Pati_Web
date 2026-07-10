import { useRef, useState } from 'react'
import LocationPicker from './LocationPicker'
import './newreportform.css'

const ANIMAL_TYPES = ['Kedi', 'Köpek', 'Kuş', 'Diğer']

const REPORT_STATUSES = [
  { value: 'lost', label: 'Kayıp', color: '#dc2626' },
  { value: 'seen', label: 'Görüldü', color: '#d97706' },
  { value: 'found', label: 'Bulundu', color: '#16a34a' },
]

export default function NewReportForm({ onSubmit, onCancel }) {
  const [animalType, setAnimalType] = useState('')
  const [customAnimalType, setCustomAnimalType] = useState('')
  const [reportStatus, setReportStatus] = useState('lost')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [locationName, setLocationName] = useState('')
  const [latitude, setLatitude] = useState(null)
  const [longitude, setLongitude] = useState(null)
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const fileInputRef = useRef(null)

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleLocationChange = (lat, lng) => {
    setLatitude(lat)
    setLongitude(lng)
  }

  const validate = () => {
    const next = {}
    if (!animalType) next.animalType = 'Hayvan türü seçin.'
    if (animalType === 'Diğer' && !customAnimalType.trim()) {
      next.customAnimalType = 'Türü belirtin.'
    }
    if (!title.trim()) next.title = 'İlan başlığı girin.'
    if (!locationName.trim()) next.locationName = 'Konum adını yazın.'
    if (latitude == null || longitude == null) {
      next.location = 'Haritadan bir konum seçin.'
    }
    return next
  }

  const resetForm = () => {
    setAnimalType('')
    setCustomAnimalType('')
    setReportStatus('lost')
    setTitle('')
    setDescription('')
    setLocationName('')
    setLatitude(null)
    setLongitude(null)
    setImageFile(null)
    setImagePreview(null)
    setErrors({})
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validation = validate()
    setErrors(validation)
    if (Object.keys(validation).length > 0) return

    setSubmitting(true)
    setSuccessMessage('')

    const resolvedAnimalType = animalType === 'Diğer' ? customAnimalType.trim() : animalType

    const payload = {
      animal_type: resolvedAnimalType,
      title: title.trim(),
      description: description.trim() || null,
      location_name: locationName.trim(),
      latitude,
      longitude,
      status: reportStatus,
      image: imageFile,
    }

    try {
      if (onSubmit) {
        await onSubmit(payload)
      } else {
        console.log('Kayıp ilanı (sahte gönderim):', payload)
      }
      setSuccessMessage('Kayıp ilanı yayınlandı. Konum ve fotoğraf akışa eklendi.')
      resetForm()
    } catch (error) {
      setErrors({ submit: error.message || 'Gönderilirken bir hata oldu, tekrar deneyin.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="new-report-page">
      <header className="new-report-header">
        <button type="button" className="new-report-back" onClick={onCancel} aria-label="Geri">
          ←
        </button>
        <h1>Kayıp İlanı</h1>
        <span className="new-report-header-paw">🐾</span>
      </header>

      <form className="new-report-form" onSubmit={handleSubmit}>
        {successMessage && <div className="success-banner">{successMessage}</div>}

        <section className="form-section">
          <label className="form-label">Fotoğraf</label>
          <div className="photo-dropzone" onClick={() => fileInputRef.current?.click()}>
            {imagePreview ? (
              <img src={imagePreview} alt="Önizleme" className="photo-preview" />
            ) : (
              <div className="photo-placeholder">
                <span className="photo-placeholder-icon">🐾</span>
                <span>Fotoğraf ekle</span>
              </div>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            hidden
          />
        </section>

        <section className="form-section">
          <label className="form-label">İlan Durumu</label>
          <div className="chip-group">
            {REPORT_STATUSES.map((status) => (
              <button
                type="button"
                key={status.value}
                className={`chip ${reportStatus === status.value ? 'chip--active' : ''}`}
                style={
                  reportStatus === status.value
                    ? { background: status.color, borderColor: status.color }
                    : undefined
                }
                onClick={() => setReportStatus(status.value)}
              >
                {status.label}
              </button>
            ))}
          </div>
        </section>

        <section className="form-section">
          <label className="form-label">Hayvan Türü</label>
          <div className="chip-group">
            {ANIMAL_TYPES.map((type) => (
              <button
                type="button"
                key={type}
                className={`chip ${animalType === type ? 'chip--active' : ''}`}
                onClick={() => setAnimalType(type)}
              >
                {type}
              </button>
            ))}
          </div>
          {animalType === 'Diğer' && (
            <input
              type="text"
              className="text-input"
              placeholder="Hayvan türünü yazın"
              value={customAnimalType}
              onChange={(e) => setCustomAnimalType(e.target.value)}
            />
          )}
          {errors.animalType && <p className="field-error">{errors.animalType}</p>}
          {errors.customAnimalType && <p className="field-error">{errors.customAnimalType}</p>}
        </section>

        <section className="form-section">
          <label className="form-label" htmlFor="title">
            Başlık
          </label>
          <input
            id="title"
            type="text"
            className="text-input"
            placeholder="Örn: Tekir kedim kampüste kayboldu"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {errors.title && <p className="field-error">{errors.title}</p>}
        </section>

        <section className="form-section">
          <label className="form-label" htmlFor="locationName">
            Konum
          </label>
          <input
            id="locationName"
            type="text"
            className="text-input"
            placeholder="Örn: Merkez Kütüphane önü"
            value={locationName}
            onChange={(e) => setLocationName(e.target.value)}
          />
          {errors.locationName && <p className="field-error">{errors.locationName}</p>}
        </section>

        <section className="form-section">
          <LocationPicker
            latitude={latitude}
            longitude={longitude}
            onChange={handleLocationChange}
          />
          {errors.location && <p className="field-error">{errors.location}</p>}
        </section>

        <section className="form-section">
          <label className="form-label" htmlFor="description">
            Açıklama
          </label>
          <textarea
            id="description"
            className="text-input text-area"
            placeholder="Sağlık durumu, tasması, rengi veya ayırt edici özelliklerini yazabilirsiniz."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
          />
        </section>

        {errors.submit && <p className="field-error field-error--submit">{errors.submit}</p>}

        <button type="submit" className="submit-btn" disabled={submitting}>
          {submitting ? 'Yayınlanıyor...' : 'İlanı Yayınla'}
        </button>
      </form>
    </div>
  )
}
