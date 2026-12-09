import { useState } from "react";
import { MapContainer, TileLayer, Marker, CircleMarker } from "react-leaflet";
import L from "leaflet";
import { USER_LOCATION } from "../data.js";
import { formatDistance } from "../helpers.js";
import OfferCard from "../components/OfferCard.jsx";

function MapView({ offers, openOffer }) {
  const [previewId, setPreviewId] = useState(null);
  const preview = offers.find((offer) => offer.id === previewId);

  return (
    <div>
      <MapContainer className="map" center={[USER_LOCATION.lat, USER_LOCATION.lng]} zoom={15}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <CircleMarker
          center={[USER_LOCATION.lat, USER_LOCATION.lng]}
          radius={8}
          pathOptions={{ color: "white", weight: 3, fillColor: "#2f6fe0", fillOpacity: 1 }}
        />
        {offers.map((offer) => (
          <Marker
            key={offer.id}
            position={[offer.lat, offer.lng]}
            icon={L.divIcon({
              className: offer.id === previewId ? "pin active" : "pin",
              html: "<span>" + offer.newPrice + " TL · " + formatDistance(offer.distance) + "</span>",
              iconSize: [0, 0],
            })}
            eventHandlers={{ click: () => setPreviewId(offer.id) }}
          />
        ))}
      </MapContainer>

      <p className="map-note">Blue dot: your saved place ({USER_LOCATION.name})</p>

      {preview && <OfferCard offer={preview} onClick={() => openOffer(preview.id)} />}
      {!preview && <p className="placeholder">Tap a price on the map to see the offer.</p>}
    </div>
  );
}

export default MapView;
