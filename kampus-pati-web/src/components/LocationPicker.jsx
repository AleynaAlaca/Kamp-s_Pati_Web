import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';


const pawIcon = new L.DivIcon({
  html: '<div class="paw-marker">🐾</div>',
  className: '',
  iconSize: [36, 36],
  iconAnchor: [18, 32],
});

// Kampüs konumunuza göre güncelleyin (varsayılan merkez).
const DEFAULT_CENTER = [39.9255, 32.8663];

function ClickHandler({ onSelect }) {
  useMapEvents({
    click(e) {
      onSelect(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function RecenterOnChange({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) map.setView(position, map.getZoom());
  }, [position, map]);
  return null;
}

export default function LocationPicker({ latitude, longitude, onChange }) {
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState('');

  const position = latitude != null && longitude != null ? [latitude, longitude] : null;

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setError('Tarayıcınız konum servisini desteklemiyor.');
      return;
    }
    setLocating(true);
    setError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onChange(pos.coords.latitude, pos.coords.longitude);
        setLocating(false);
      },
      () => {
        setError('Konum alınamadı. Haritadan manuel seçebilirsiniz.');
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleDragEnd = (e) => {
    const { lat, lng } = e.target.getLatLng();
    onChange(lat, lng);
  };

  return (
    <div className="location-picker">
      <div className="location-picker__header">
        <span className="location-picker__label">Konum</span>
        <button
          type="button"
          className="location-picker__gps-btn"
          onClick={handleUseMyLocation}
          disabled={locating}
        >
          {locating ? 'Konum alınıyor...' : '📍 Konumumu kullan'}
        </button>
      </div>

      <div className="location-picker__map-wrap">
        <MapContainer
          center={position || DEFAULT_CENTER}
          zoom={position ? 16 : 15}
          scrollWheelZoom={false}
          style={{ height: '220px', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap katkıda bulunanlar'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <ClickHandler onSelect={onChange} />
          {position && (
            <>
              <Marker
                position={position}
                icon={pawIcon}
                draggable
                eventHandlers={{ dragend: handleDragEnd }}
              />
              <RecenterOnChange position={position} />
            </>
          )}
        </MapContainer>
      </div>

      <p className="location-picker__hint">
        Kaybolduğu veya görüldüğü noktayı seçin, işareti sürükleyerek düzeltin.
      </p>

      {error && <p className="location-picker__error">{error}</p>}

      {position && (
        <p className="location-picker__coords">
          {position[0].toFixed(5)}, {position[1].toFixed(5)}
        </p>
      )}
    </div>
  );
}
