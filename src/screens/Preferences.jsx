import { FOOD_TYPES, DISTANCES, MAX_PRICE_LIMIT, USER_LOCATION } from "../data.js";
import Header from "../components/Header.jsx";
import { formatDistance, toggle } from "../helpers.js";

function Preferences({ preferences, updatePreferences, goBack }) {
  return (
    <div className="screen">
      <Header title="Notification preferences" goBack={goBack} />
      <p className="muted">Changes are saved automatically.</p>

      <h2 className="label">Food I like</h2>
      <div className="chips">
        {FOOD_TYPES.map((type) => (
          <button
            key={type}
            className={preferences.foodTypes.includes(type) ? "chip active" : "chip"}
            onClick={() =>
              updatePreferences({ ...preferences, foodTypes: toggle(preferences.foodTypes, type) })
            }
          >
            {type}
          </button>
        ))}
      </div>

      <h2 className="label">How far</h2>
      <div className="chips">
        {DISTANCES.map((distance) => (
          <button
            key={distance}
            className={preferences.distance === distance ? "chip active" : "chip"}
            onClick={() => updatePreferences({ ...preferences, distance: distance })}
          >
            {formatDistance(distance)}
          </button>
        ))}
      </div>

      <h2 className="label">Location</h2>
      <div className="box">
        <strong>{USER_LOCATION.name} (saved place)</strong>
        <p className="muted">No live tracking, only places you save</p>
      </div>

      <h2 className="label">Max price</h2>
      <input
        className="slider"
        type="range"
        min="50"
        max={MAX_PRICE_LIMIT}
        step="10"
        value={preferences.maxPrice}
        onChange={(event) =>
          updatePreferences({ ...preferences, maxPrice: Number(event.target.value) })
        }
      />
      <p className="slider-value">
        {preferences.maxPrice === MAX_PRICE_LIMIT
          ? "Any price"
          : "Up to " + preferences.maxPrice + " TL"}
      </p>

      <h2 className="label">Notifications</h2>
      <label className="box switch-row">
        <span>
          <strong>New offers that match</strong>
          <span className="muted block">
            {preferences.foodTypes.join(", ")} · {formatDistance(preferences.distance)}
          </span>
        </span>
        <input
          className="switch"
          type="checkbox"
          checked={preferences.notifications}
          onChange={(event) =>
            updatePreferences({ ...preferences, notifications: event.target.checked })
          }
        />
      </label>
      <label className="box switch-row">
        <span>
          <strong>Quiet hours</strong>
          <span className="muted block">22:00 – 08:00</span>
        </span>
        <input
          className="switch"
          type="checkbox"
          checked={preferences.quietHours}
          onChange={(event) =>
            updatePreferences({ ...preferences, quietHours: event.target.checked })
          }
        />
      </label>
    </div>
  );
}

export default Preferences;
