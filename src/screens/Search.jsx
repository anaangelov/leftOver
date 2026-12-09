import OfferCard from "../components/OfferCard.jsx";
import MapView from "./MapView.jsx";

const times = ["Now", "1 hour", "Tonight", "All"];

function Search({
  offers,
  searchText,
  setSearchText,
  time,
  setTime,
  view,
  setView,
  filterCount,
  goTo,
  openOffer,
}) {
  return (
    <div className="screen">
      <h1 className="screen-title">All offers</h1>

      <label className="search-field">
        <svg className="icon" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          type="text"
          placeholder="Search food or shop"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </label>

      <div className="segmented">
        {times.map((option) => (
          <button
            key={option}
            className={time === option ? "active" : ""}
            onClick={() => setTime(option)}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="toolbar">
        <span>
          {offers.length} {offers.length === 1 ? "offer" : "offers"}
        </span>
        <button
          className={filterCount > 0 ? "filters-button active" : "filters-button"}
          onClick={() => goTo("filters")}
        >
          <svg className="icon" viewBox="0 0 24 24">
            <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
          </svg>
          {filterCount > 0 ? "Filters (" + filterCount + ")" : "Filters"}
        </button>
        <div className="toggle">
          <button className={view === "list" ? "active" : ""} onClick={() => setView("list")}>
            List
          </button>
          <button className={view === "map" ? "active" : ""} onClick={() => setView("map")}>
            Map
          </button>
        </div>
      </div>

      {view === "map" && <MapView offers={offers} openOffer={openOffer} />}

      {view === "list" && offers.length === 0 && (
        <p className="placeholder">No offers found. Try another time or search.</p>
      )}

      {view === "list" && (
        <div className="offer-list">
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} onClick={() => openOffer(offer.id)} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Search;
