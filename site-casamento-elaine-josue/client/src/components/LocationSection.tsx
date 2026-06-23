import { MapPin, Clock, Phone } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';

interface LocationSectionProps {
  venueName: string;
  address: string;
  city: string;
  zipCode: string;
  date: string;
  time: string;
  phone?: string;
  venueImageUrl?: string;
  googleMapsUrl: string;
  latitude: number;
  longitude: number;
}

export default function LocationSection({
  venueName,
  address,
  city,
  zipCode,
  date,
  time,
  phone,
  venueImageUrl,
  googleMapsUrl,
  latitude,
  longitude,
}: LocationSectionProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<google.maps.Map | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    if (!mapContainer.current) return;

    // Initialize map
    const initMap = () => {
      map.current = new google.maps.Map(mapContainer.current!, {
        zoom: 16,
        center: { lat: latitude, lng: longitude },
        styles: [
          {
            featureType: 'all',
            elementType: 'labels.text.fill',
            stylers: [{ color: '#2C2420' }],
          },
          {
            featureType: 'water',
            elementType: 'geometry.fill',
            stylers: [{ color: '#E8E5E0' }],
          },
        ],
      });

      // Add marker
      new google.maps.Marker({
        position: { lat: latitude, lng: longitude },
        map: map.current,
        title: venueName,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 12,
          fillColor: '#D4AF37',
          fillOpacity: 1,
          strokeColor: '#FFFFFF',
          strokeWeight: 2,
        },
      });

      setMapLoaded(true);
    };

    // Load Google Maps script if not already loaded
    if (window.google && window.google.maps) {
      initMap();
    } else {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyDummyKey&libraries=places`;
      script.async = true;
      script.defer = true;
      script.onload = initMap;
      document.head.appendChild(script);
    }
  }, [latitude, longitude, venueName]);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <MapPin className="text-[#D4AF37]" size={40} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C2420] mb-4" style={{fontFamily: "'Playfair Display', serif"}}>
            Local do Casamento
          </h2>
          <div className="gold-divider mb-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left: Venue Image */}
          {venueImageUrl && (
            <div className="rounded-lg overflow-hidden shadow-xl">
              <img
                src={venueImageUrl}
                alt={venueName}
                className="w-full h-96 object-cover"
              />
            </div>
          )}

          {/* Right: Information */}
          <div>
            <h3 className="text-3xl font-semibold text-[#2C2420] mb-6" style={{fontFamily: "'Playfair Display', serif"}}>
              {venueName}
            </h3>

            {/* Address */}
            <div className="mb-6 pb-6 border-b-2 border-[#E8E5E0]">
              <p className="text-[#8B8680] text-sm uppercase tracking-wide mb-2">
                Endereço
              </p>
              <p className="text-[#2C2420] text-lg font-medium">
                {address}
              </p>
              <p className="text-[#8B8680]">
                {city} - {zipCode}
              </p>
            </div>

            {/* Date & Time */}
            <div className="space-y-4 mb-6 pb-6 border-b-2 border-[#E8E5E0]">
              <div className="flex items-start gap-3">
                <Clock className="text-[#D4AF37] flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-[#8B8680] text-sm uppercase tracking-wide">Data</p>
                  <p className="text-[#2C2420] text-lg font-medium">{date}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="text-[#D4AF37] flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-[#8B8680] text-sm uppercase tracking-wide">Horário</p>
                  <p className="text-[#2C2420] text-lg font-medium">{time}</p>
                </div>
              </div>
            </div>

            {/* Phone */}
            {phone && (
              <div className="mb-6 pb-6 border-b-2 border-[#E8E5E0]">
                <div className="flex items-start gap-3">
                  <Phone className="text-[#D4AF37] flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="text-[#8B8680] text-sm uppercase tracking-wide">
                      Contato
                    </p>
                    <a
                      href={`tel:${phone}`}
                      className="text-[#2C2420] text-lg font-medium hover:text-[#D4AF37] transition-colors"
                    >
                      {phone}
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wedding-button text-center"
              >
                Ver no Mapa
              </a>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="wedding-button-secondary text-center"
              >
                Traçar Rota
              </a>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="mt-12 rounded-lg overflow-hidden shadow-xl">
          <div
            ref={mapContainer}
            className="w-full h-96 md:h-[500px] bg-[#E8E5E0]"
          ></div>
        </div>
      </div>
    </section>
  );
}
