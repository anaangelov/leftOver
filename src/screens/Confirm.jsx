import Header from "../components/Header.jsx";
import { formatDistance, itemsText, pickupText } from "../helpers.js";

function Confirm({ offer, reserveOffer, goTo, goBack }) {
  return (
    <div className="screen screen-with-footer">
      <Header title="Confirm reservation" goBack={goBack} />

      <div className="box">
        <h3 className="shop-name">{offer.shop}</h3>
        <p className="muted">
          {itemsText(offer)} · serves {offer.serves}
        </p>
        <p className="muted">
          Pickup {pickupText(offer)} · {formatDistance(offer.distance)}
        </p>
      </div>

      <div className="summary">
        <div className="box-row">
          <span>Original price</span>
          <span className="old-price">{offer.oldPrice} TL</span>
        </div>
        <div className="box-row savings-text">
          <span>You save</span>
          <span>{offer.oldPrice - offer.newPrice} TL</span>
        </div>
        <div className="box-row box-total">
          <span>Total</span>
          <span>{offer.newPrice} TL</span>
        </div>
      </div>

      <h2 className="label">Payment</h2>
      <div className="box">
        <div className="box-row">
          <span>Saved card · Visa •••• 4242</span>
          <button className="link-button" onClick={() => goTo("development")}>
            Change
          </button>
        </div>
      </div>
      <p className="muted">Free cancellation until {offer.pickupStart}</p>

      <div className="footer">
        <button className="primary-button" onClick={reserveOffer}>
          Pay {offer.newPrice} TL
        </button>
        <button className="plain-button" onClick={goBack}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default Confirm;
