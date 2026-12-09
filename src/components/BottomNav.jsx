const tabs = [
  {
    id: "home",
    label: "Home",
    icon: (
      <>
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path d="M9 22V12h6v10" />
      </>
    ),
  },
  {
    id: "search",
    label: "Search",
    icon: (
      <>
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
      </>
    ),
  },
  {
    id: "orders",
    label: "Orders",
    icon: (
      <>
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </>
    ),
  },
  {
    id: "profile",
    label: "Profile",
    icon: (
      <>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </>
    ),
  },
];

function BottomNav({ screen, onSelect }) {
  return (
    <nav className="bottom-nav">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={screen === tab.id ? "nav-tab active" : "nav-tab"}
          onClick={() => onSelect(tab.id)}
        >
          <svg className="icon" viewBox="0 0 24 24">
            {tab.icon}
          </svg>
          {tab.label}
        </button>
      ))}
    </nav>
  );
}

export default BottomNav;
