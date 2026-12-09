import Header from "../components/Header.jsx";

function UnderDevelopment({ goBack, openTab }) {
  return (
    <div className="screen screen-with-footer">
      <Header title="Coming soon" goBack={goBack} />

      <div className="empty-state">
        <div className="empty-icon">
          <svg className="icon" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
        </div>
        <h2>Under development</h2>
        <p>This part of LeftOver is not available in the demo yet.</p>
      </div>

      <div className="footer">
        <button className="secondary-button" onClick={() => openTab("home")}>
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default UnderDevelopment;
