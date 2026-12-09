import { useState, useEffect } from "react";
import { defaultOffers, defaultOrders, defaultPreferences, defaultFilters } from "./data.js";
import BottomNav from "./components/BottomNav.jsx";
import Toast from "./components/Toast.jsx";
import Home from "./screens/Home.jsx";
import Search from "./screens/Search.jsx";
import Filters from "./screens/Filters.jsx";
import OfferDetail from "./screens/OfferDetail.jsx";
import Confirm from "./screens/Confirm.jsx";
import PickupTicket from "./screens/PickupTicket.jsx";
import Orders from "./screens/Orders.jsx";
import Profile from "./screens/Profile.jsx";
import Preferences from "./screens/Preferences.jsx";
import Favorites from "./screens/Favorites.jsx";
import UnderDevelopment from "./screens/UnderDevelopment.jsx";

const screensWithNav = ["home", "search", "orders", "ticket", "profile"];

function load(key, startValue) {
  const saved = localStorage.getItem(key);
  if (saved) {
    return JSON.parse(saved);
  }
  return startValue;
}

function App() {
  const [screen, setScreen] = useState("home");
  const [history, setHistory] = useState([]);
  const [toast, setToast] = useState("");
  const [offers, setOffers] = useState(defaultOffers);
  const [selectedOfferId, setSelectedOfferId] = useState(null);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [preferences, setPreferences] = useState(load("preferences", defaultPreferences));
  const [orders, setOrders] = useState(load("orders", defaultOrders));
  const [favorites, setFavorites] = useState(load("favorites", []));
  const [searchText, setSearchText] = useState("");
  const [time, setTime] = useState("All");
  const [filters, setFilters] = useState(defaultFilters);
  const [view, setView] = useState("list");

  useEffect(() => {
    localStorage.setItem("preferences", JSON.stringify(preferences));
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [preferences, orders, favorites]);

  const selectedOffer = offers.find((offer) => offer.id === selectedOfferId);
  const selectedOrder = orders.find((order) => order.id === selectedOrderId);

  function goTo(nextScreen) {
    setHistory([...history, screen]);
    setScreen(nextScreen);
  }

  function goBack() {
    setScreen(history[history.length - 1]);
    setHistory(history.slice(0, -1));
  }

  function openTab(tab) {
    setHistory([]);
    setScreen(tab);
  }

  function showToast(message) {
    setToast(message);
    setTimeout(() => setToast(""), 2000);
  }

  function openOffer(offerId) {
    setSelectedOfferId(offerId);
    goTo("offer");
  }

  function openTicket(orderId) {
    setSelectedOrderId(orderId);
    goTo("ticket");
  }

  function changeLeft(offerId, change) {
    setOffers(
      offers.map((offer) =>
        offer.id === offerId ? { ...offer, left: offer.left + change } : offer
      )
    );
  }

  function reserveOffer() {
    const order = { id: Date.now(), offer: selectedOffer, active: true };
    setOrders([order, ...orders]);
    changeLeft(selectedOffer.id, -1);
    setSelectedOrderId(order.id);
    // After paying, the back arrow should lead to Orders, not back to the payment screen
    setHistory(["orders"]);
    setScreen("ticket");
    showToast("Reserved! Show the QR code at the shop");
  }

  function cancelOrder() {
    setOrders(orders.filter((order) => order.id !== selectedOrder.id));
    changeLeft(selectedOrder.offer.id, 1);
    openTab("orders");
    showToast("Reservation cancelled");
  }

  function toggleFavorite(shop) {
    if (favorites.includes(shop)) {
      setFavorites(favorites.filter((name) => name !== shop));
      showToast("Removed from favorites");
    } else {
      setFavorites([...favorites, shop]);
      showToast("Added to favorites");
    }
  }

  function updatePreferences(newPreferences) {
    setPreferences(newPreferences);
    showToast("Saved");
  }

  function notifyAboutFilters() {
    setPreferences({
      ...preferences,
      // Keep the old food types if none are picked in the filters
      foodTypes: filters.foodTypes.length > 0 ? filters.foodTypes : preferences.foodTypes,
      distance: filters.distance,
      maxPrice: filters.maxPrice,
    });
    showToast("Saved to your notification preferences");
  }

  function matchesSearch(offer) {
    const itemNames = offer.items.map((item) => item.name).join(" ");
    const text = (offer.shop + " " + offer.foodType + " " + itemNames).toLowerCase();
    return text.includes(searchText.toLowerCase());
  }

  // Times are "HH:MM" text, so they compare correctly as strings. The demo time is 17:40.
  function matchesTime(offer) {
    if (time === "All") return true;
    if (offer.day !== "today") return false;
    if (time === "Now") return offer.pickupStart <= "18:10";
    if (time === "1 hour") return offer.pickupStart <= "18:40";
    return true;
  }

  function matchesFilters(offer) {
    if (filters.foodTypes.length > 0 && !filters.foodTypes.includes(offer.foodType)) {
      return false;
    }
    if (filters.dietary.includes("Gluten-free") && offer.allergens.includes("Gluten")) {
      return false;
    }
    if (filters.dietary.includes("Lactose-free") && offer.allergens.includes("Milk")) {
      return false;
    }
    if (filters.dietary.includes("Halal") && !offer.halal) {
      return false;
    }
    return offer.distance <= filters.distance && offer.newPrice <= filters.maxPrice;
  }

  const filteredOffers = offers.filter(
    (offer) => matchesSearch(offer) && matchesTime(offer) && matchesFilters(offer)
  );

  let filterCount = filters.foodTypes.length + filters.dietary.length;
  if (filters.distance !== defaultFilters.distance) filterCount = filterCount + 1;
  if (filters.maxPrice !== defaultFilters.maxPrice) filterCount = filterCount + 1;

  return (
    <div className="phone">
      <main className="content">
        {screen === "home" && (
          <Home offers={offers} preferences={preferences} goTo={goTo} openOffer={openOffer} />
        )}
        {screen === "search" && (
          <Search
            offers={filteredOffers}
            searchText={searchText}
            setSearchText={setSearchText}
            time={time}
            setTime={setTime}
            view={view}
            setView={setView}
            filterCount={filterCount}
            goTo={goTo}
            openOffer={openOffer}
          />
        )}
        {screen === "filters" && (
          <Filters
            filters={filters}
            setFilters={setFilters}
            count={filteredOffers.length}
            onNotify={notifyAboutFilters}
            goBack={goBack}
          />
        )}
        {screen === "offer" && (
          <OfferDetail
            offer={selectedOffer}
            isFavorite={favorites.includes(selectedOffer.shop)}
            toggleFavorite={toggleFavorite}
            goTo={goTo}
            goBack={goBack}
          />
        )}
        {screen === "confirm" && (
          <Confirm offer={selectedOffer} reserveOffer={reserveOffer} goTo={goTo} goBack={goBack} />
        )}
        {screen === "ticket" && (
          <PickupTicket order={selectedOrder} cancelOrder={cancelOrder} goBack={goBack} />
        )}
        {screen === "orders" && <Orders orders={orders} openTicket={openTicket} />}
        {screen === "profile" && <Profile goTo={goTo} />}
        {screen === "preferences" && (
          <Preferences
            preferences={preferences}
            updatePreferences={updatePreferences}
            goBack={goBack}
          />
        )}
        {screen === "favorites" && (
          <Favorites
            offers={offers}
            favorites={favorites}
            openOffer={openOffer}
            goBack={goBack}
          />
        )}
        {screen === "development" && <UnderDevelopment goBack={goBack} openTab={openTab} />}
      </main>
      {screensWithNav.includes(screen) && (
        <BottomNav screen={screen === "ticket" ? "orders" : screen} onSelect={openTab} />
      )}
      {toast && <Toast message={toast} />}
    </div>
  );
}

export default App;
