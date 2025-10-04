import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { useTranslation } from 'react-i18next';
import { Navigation, Phone, Clock } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const customIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

function HospitalMap() {
  const { t } = useTranslation();
  const [userLocation, setUserLocation] = useState([28.6139, 77.2090]);
  const [hospitals, setHospitals] = useState([
    { id: 1, name: 'City General Hospital', lat: 28.6189, lng: 77.2140, services: ['24/7 Emergency', 'Pediatrics', 'Cardiology'], phone: '+91-11-2345-6789' },
    { id: 2, name: 'Apollo Healthcare', lat: 28.6089, lng: 77.2040, services: ['24/7 Emergency', 'Orthopedics', 'Neurology'], phone: '+91-11-2345-6790' },
    { id: 3, name: 'Max Super Specialty', lat: 28.6239, lng: 77.2190, services: ['ICU', 'Surgery', 'Oncology'], phone: '+91-11-2345-6791' }
  ]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude]);
        },
        (error) => console.log('Geolocation error:', error)
      );
    }
  }, []);

  const navigateToHospital = (lat, lng) => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank');
  };

  return (
    <div className="hospital-map">
      <h3>{t('map.title')}</h3>
      <MapContainer center={userLocation} zoom={13} style={{ height: '400px', borderRadius: '12px' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        {hospitals.map(hospital => (
          <Marker key={hospital.id} position={[hospital.lat, hospital.lng]} icon={customIcon}>
            <Popup>
              <div className="hospital-popup">
                <h4>{hospital.name}</h4>
                <div className="popup-services">
                  {hospital.services.map((service, idx) => (
                    <span key={idx} className="service-tag">{service}</span>
                  ))}
                </div>
                <div className="popup-contact">
                  <Phone size={14} />
                  <span>{hospital.phone}</span>
                </div>
                <button 
                  className="navigate-btn"
                  onClick={() => navigateToHospital(hospital.lat, hospital.lng)}
                >
                  <Navigation size={14} />
                  {t('map.navigate')}
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default HospitalMap;
