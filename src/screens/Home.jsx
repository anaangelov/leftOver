import { savingsPercent, itemsText, pickupText } from "../helpers.js";

function Home({ offers, preferences, goTo, openOffer }) {
  const recommended = offers.filter(
    (offer) =>
      preferences.foodTypes.includes(offer.foodType) &&
      offer.distance <= preferences.distance &&
      offer.newPrice <= preferences.maxPrice
  );

  return (
    <div className="screen">
      <header className="home-header">
        <div>
          <h1 className="app-name">LeftOver</h1>
          <p className="location">Near Campus · {preferences.distance} km</p>
        </div>
        <button
          className="icon-button"
          aria-label="Notification preferences"
          onClick={() => goTo("preferences")}
        >
          <svg className="icon" viewBox="0 0 24 24">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </button>
      </header>

      <h2 className="section-title">Recommended for you</h2>
      <p className="section-note">
        Based on your preferences ·{" "}
        <button className="link-button" onClick={() => goTo("preferences")}>
          Edit
        </button>
      </p>

      {recommended.length === 0 && (
        <p className="placeholder">No offers match your preferences right now.</p>
      )}

      <div className="offer-grid">
        {recommended.map((offer) => (
          <button key={offer.id} className="grid-card" onClick={() => openOffer(offer.id)}>
            <div className="photo">
              {offer.photo && <img src={offer.photo} alt={offer.shop} />}
              <span className="savings-badge">-{savingsPercent(offer)}%</span>
            </div>
            <div className="grid-card-info">
              <h3 className="shop-name">{offer.shop}</h3>
              <p className="items">{itemsText(offer)}</p>
              <p className="prices">
                <span className="old-price">{offer.oldPrice} TL</span>
                <span className="new-price">{offer.newPrice} TL</span>
              </p>
              <p className="pickup">{pickupText(offer)}</p>
            </div>
          </button>
        ))}
      </div>

      <button className="secondary-button" onClick={() => goTo("search")}>
        See all offers
      </button>
    </div>
  );
}

export default Home;
