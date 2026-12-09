const rows = [
  { label: "Notification preferences", screen: "preferences" },
  { label: "Favorite restaurants", screen: "favorites" },
  { label: "Allergies and diet", screen: "development" },
  { label: "Payment methods", screen: "development" },
  { label: "Help", screen: "development" },
];

function Profile({ goTo }) {
  return (
    <div className="screen">
      <h1 className="screen-title">Profile</h1>
      <div className="menu">
        {rows.map((row) => (
          <button key={row.label} className="menu-row" onClick={() => goTo(row.screen)}>
            {row.label}
            <svg className="icon" viewBox="0 0 24 24">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Profile;
