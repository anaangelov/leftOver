import { formatDistance, savingsPercent, itemsText, pickupText } from "../helpers.js";

function OfferCard({ offer, onClick }) {
  return (
    <button className="offer-card" onClick={onClick}>
      <div className="offer-card-photo">
        {offer.photo && <img src={offer.photo} alt={offer.shop} />}
      </div>
      <div className="offer-card-info">
        <div className="offer-card-row">
          <h3 className="shop-name">{offer.shop}</h3>
          <span className="new-price">{offer.newPrice} TL</span>
        </div>
        <div className="offer-card-row">
          <p className="items">
            {itemsText(offer)} · serves {offer.serves}
          </p>
          <span className="old-price">{offer.oldPrice} TL</span>
        </div>
        <div className="offer-card-row">
          <p className="pickup">
            {formatDistance(offer.distance)} · {pickupText(offer)}
          </p>
          <span className="savings-badge">-{savingsPercent(offer)}%</span>
        </div>
      </div>
    </button>
  );
}

export default OfferCard;
