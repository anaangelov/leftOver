import { MapContainer, TileLayer, CircleMarker } from "react-leaflet";
import { USER_LOCATION } from "../data.js";
import { formatDistance, savingsPercent, pickupText } from "../helpers.js";

function OfferDetail({ offer, isFavorite, toggleFavorite, goTo, goBack }) {
  return (
    <div className="detail screen-with-footer">
      <div className="detail-photo">
        {offer.photo && <img src={offer.photo} alt={offer.shop} />}
        <button className="round-button back" aria-label="Back" onClick={goBack}>
          <svg className="icon" viewBox="0 0 24 24">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <button
          className={isFavorite ? "round-button heart active" : "round-button heart"}
          aria-label="Favorite"
          onClick={() => toggleFavorite(offer.shop)}
        >
          <svg className="icon" viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      <div className="detail-body">
        <h1 className="screen-title">{offer.shop}</h1>
        <p className="muted">Pickup {pickupText(offer)}</p>

        <h2 className="label">What's inside</h2>
        <div className="box">
          {offer.items.map((item) => (
            <div key={item.name} className="box-row">
              <span>{item.name}</span>
              <span>× {item.quantity}</span>
            </div>
          ))}
          <div className="box-row box-total">
            <span>Serves about {offer.serves}</span>
            <span>{offer.left} left</span>
          </div>
        </div>

        <h2 className="label">Allergens</h2>
        {offer.allergens.length === 0 && <p className="muted">No allergens listed</p>}
        <div className="chips">
          {offer.allergens.map((allergen) => (
            <span key={allergen} className="chip">
              {allergen}
            </span>
          ))}
        </div>

        <h2 className="label">Location · {formatDistance(offer.distance)}</h2>
        <MapContainer className="small-map" center={[offer.lat, offer.lng]} zoom={15}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <CircleMarker
            center={[USER_LOCATION.lat, USER_LOCATION.lng]}
            radius={7}
            pathOptions={{ color: "white", weight: 3, fillColor: "#2f6fe0", fillOpacity: 1 }}
          />
          <CircleMarker
            center={[offer.lat, offer.lng]}
            radius={10}
            pathOptions={{ color: "white", weight: 3, fillColor: "#2f7a4f", fillOpacity: 1 }}
          />
        </MapContainer>

        <div className="footer price-footer">
          <div className="price-block">
            <span className="old-price">{offer.oldPrice} TL</span>
            <div className="prices">
              <span className="new-price">{offer.newPrice} TL</span>
              <span className="savings-badge">-{savingsPercent(offer)}%</span>
            </div>
          </div>
          <button
            className="primary-button"
            disabled={offer.left === 0}
            onClick={() => goTo("confirm")}
          >
            {offer.left === 0 ? "Sold out" : "Reserve"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default OfferDetail;
