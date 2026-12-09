import { itemsText, pickupText } from "../helpers.js";

function Orders({ orders, openTicket }) {
  const activeOrders = orders.filter((order) => order.active);
  const pastOrders = orders.filter((order) => !order.active);

  return (
    <div className="screen">
      <h1 className="screen-title">Your orders</h1>

      <h2 className="label">Active</h2>
      {activeOrders.length === 0 && (
        <p className="muted">No active orders. Reserve an offer to see it here.</p>
      )}
      <div className="order-list">
        {activeOrders.map((order) => (
          <button key={order.id} className="order-card current" onClick={() => openTicket(order.id)}>
            <div className="box-row">
              <span className="shop-name">{order.offer.shop}</span>
              <span className="ready">Ready at {order.offer.pickupStart}</span>
            </div>
            <p className="muted">
              {itemsText(order.offer)} · {pickupText(order.offer)}
            </p>
            <span className="link-text">Show QR code</span>
          </button>
        ))}
      </div>

      <h2 className="label">Past</h2>
      <div className="order-list">
        {pastOrders.map((order) => (
          <div key={order.id} className="order-card past">
            <span className="shop-name">{order.offer.shop}</span>
            <p className="muted">{order.pickedUp} · picked up</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Orders;
