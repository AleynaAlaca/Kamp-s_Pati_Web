import './ReportFeed.css'

const STATUS_META = {
  lost: { label: 'Kayıp', tone: 'lost' },
  seen: { label: 'Görüldü', tone: 'seen' },
  found: { label: 'Bulundu', tone: 'found' },
  open: { label: 'Kayıp', tone: 'lost' },
  in_progress: { label: 'Görüldü', tone: 'seen' },
  resolved: { label: 'Bulundu', tone: 'found' },
}

function getStatusMeta(status) {
  return STATUS_META[status] ?? STATUS_META.lost
}

function formatTime(value) {
  if (!value) return 'az önce'

  const timestamp = new Date(value).getTime()
  if (Number.isNaN(timestamp)) return 'az önce'

  const diffMinutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60000))
  if (diffMinutes < 1) return 'az önce'
  if (diffMinutes < 60) return `${diffMinutes} dk önce`

  const diffHours = Math.floor(diffMinutes / 60)
  if (diffHours < 24) return `${diffHours} sa önce`

  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'short',
  }).format(timestamp)
}

function getMapUrl(report) {
  if (report.latitude == null || report.longitude == null) return null
  return `https://www.google.com/maps?q=${report.latitude},${report.longitude}`
}

function ReportFeed({ reports = [], loading, error, onNewReport, onLogout, user }) {
  return (
    <div className="feed-wrapper">
      <div className="feed-header">
        <div className="feed-brand">
          <span className="feed-paw">🐾</span>
          <div>
            <span>Kampüs Pati</span>
            {user?.name && <small>{user.name}</small>}
          </div>
        </div>
        <div className="feed-actions">
          <button className="feed-add-button" onClick={onNewReport} aria-label="Yeni kayıp ilanı ekle">
            +
          </button>
        </div>
      </div>

      {loading && <div className="feed-state">İlanlar yükleniyor...</div>}
      {error && <div className="feed-state feed-state--error">{error}</div>}

      {!loading && reports.length === 0 && (
        <div className="feed-state">
          Henüz kayıp ilanı yok. İlk konumu ve fotoğrafı sen ekleyebilirsin.
        </div>
      )}

      <div className="feed-list">
        {reports.map((report) => {
          const statusMeta = getStatusMeta(report.status)
          const imageUrl = report.image_url ?? report.imageUrl
          const title = report.title || 'Kayıp ilanı'
          const animalType = report.animal_type ?? report.animalType
          const mapUrl = getMapUrl(report)

          return (
            <article className="feed-card" key={report.id}>
              <div className="feed-photo">
                {imageUrl ? (
                  <img src={imageUrl} alt={title} />
                ) : (
                  <div className="feed-photo-placeholder">
                    <span>🐾</span>
                    <small>Fotoğraf bekleniyor</small>
                  </div>
                )}
              </div>

              <div className="feed-content">
                <div className="feed-status-row">
                  <div className="feed-badges">
                    <span className={`feed-status feed-status-${statusMeta.tone}`}>
                      {statusMeta.label}
                    </span>
                    {animalType && <span className="feed-animal-type">{animalType}</span>}
                  </div>
                  <span className="feed-time">{formatTime(report.created_at ?? report.time)}</span>
                </div>
                <p className="feed-title">{title}</p>
                {report.description && <p className="feed-description">{report.description}</p>}
                {mapUrl && (
                  <a className="feed-map-link" href={mapUrl} target="_blank" rel="noreferrer">
                    Haritada aç
                  </a>
                )}
              </div>
            </article>
          )
        })}
      </div>

      {onLogout && (
        <button className="feed-logout-button feed-logout-button--bottom" onClick={onLogout} type="button">
          Çıkış yap
        </button>
      )}
    </div>
  )
}

export default ReportFeed
