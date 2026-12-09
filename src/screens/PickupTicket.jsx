import { useState } from "react";
import Header from "../components/Header.jsx";
import { pickupText } from "../helpers.js";

function PickupTicket({ order, cancelOrder, goBack }) {
  const [showDetails, setShowDetails] = useState(false);
  const offer = order.offer;

  return (
    <div className="screen">
      <Header title="Your pickup" goBack={goBack} />

      <div className="status-box">
        <strong>Reserved and paid</strong>
        <span>Ready for pickup at {offer.pickupStart}</span>
      </div>

      <img className="qr" src="images/qr.png" alt="QR code for this order" />
      <p className="note">Show this QR code in the shop · works offline</p>

      <div className="box">
        <h3 className="shop-name">{offer.shop}</h3>
        <p className="muted">{pickupText(offer)}</p>

        {showDetails && (
          <div className="details">
            {offer.items.map((item) => (
              <div key={item.name} className="box-row">
                <span>{item.name}</span>
                <span>× {item.quantity}</span>
              </div>
            ))}
            <div className="box-row">
              <span>Serves about</span>
              <span>{offer.serves}</span>
            </div>
            <div className="box-row">
              <span>Allergens</span>
              <span>{offer.allergens.length > 0 ? offer.allergens.join(", ") : "None"}</span>
            </div>
            <div className="box-row">
              <span>Paid</span>
              <span>{offer.newPrice} TL · saved card</span>
            </div>
            <div className="box-row savings-text">
              <span>You saved</span>
              <span>{offer.oldPrice - offer.newPrice} TL</span>
            </div>
          </div>
        )}

        <button className="link-button" onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? "Hide details" : "See details"}
        </button>
      </div>

      <button className="plain-button" onClick={cancelOrder}>
        Cancel reservation
      </button>
      <p className="note">Free cancellation until {offer.pickupStart}</p>
    </div>
  );
}

export default PickupTicket;
