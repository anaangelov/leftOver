import { FOOD_TYPES, DIETARY_OPTIONS, DISTANCES, MAX_PRICE_LIMIT } from "../data.js";
import Header from "../components/Header.jsx";
import { formatDistance, toggle } from "../helpers.js";

function Filters({ filters, setFilters, count, onNotify, goBack }) {
  return (
    <div className="screen screen-with-footer">
      <Header title="Filters" goBack={goBack} />

      <h2 className="label">Food type</h2>
      <div className="chips">
        {FOOD_TYPES.map((type) => (
          <button
            key={type}
            className={filters.foodTypes.includes(type) ? "chip active" : "chip"}
            onClick={() => setFilters({ ...filters, foodTypes: toggle(filters.foodTypes, type) })}
          >
            {type}
          </button>
        ))}
      </div>

      <h2 className="label">Distance</h2>
      <div className="chips">
        {DISTANCES.map((distance) => (
          <button
            key={distance}
            className={filters.distance === distance ? "chip active" : "chip"}
            onClick={() => setFilters({ ...filters, distance: distance })}
          >
            {formatDistance(distance)}
          </button>
        ))}
      </div>

      <h2 className="label">Max price</h2>
      <input
        className="slider"
        type="range"
        min="50"
        max={MAX_PRICE_LIMIT}
        step="10"
        value={filters.maxPrice}
        onChange={(event) => setFilters({ ...filters, maxPrice: Number(event.target.value) })}
      />
      <p className="slider-value">
        {filters.maxPrice === MAX_PRICE_LIMIT ? "Any price" : "Up to " + filters.maxPrice + " TL"}
      </p>

      <h2 className="label">Dietary</h2>
      <div className="chips">
        {DIETARY_OPTIONS.map((option) => (
          <button
            key={option}
            className={filters.dietary.includes(option) ? "chip active" : "chip"}
            onClick={() => setFilters({ ...filters, dietary: toggle(filters.dietary, option) })}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="footer">
        <button className="secondary-button" onClick={onNotify}>
          Notify me about offers like this
        </button>
        <button className="primary-button" onClick={goBack}>
          Show {count} {count === 1 ? "offer" : "offers"}
        </button>
      </div>
    </div>
  );
}

export default Filters;
