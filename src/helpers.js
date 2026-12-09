export function formatDistance(distance) {
  if (distance < 1) {
    return distance * 1000 + " m";
  }
  return distance + " km";
}

export function savingsPercent(offer) {
  return Math.round(100 - (offer.newPrice / offer.oldPrice) * 100);
}

export function itemsText(offer) {
  return offer.items.map((item) => item.quantity + "× " + item.name).join(", ");
}

export function pickupText(offer) {
  const day = offer.day === "today" ? "Today" : "Tomorrow";
  return day + " " + offer.pickupStart + "–" + offer.pickupEnd;
}

// Adds the value to the list, or removes it if it is already there
export function toggle(list, value) {
  if (list.includes(value)) {
    return list.filter((item) => item !== value);
  }
  return [...list, value];
}
