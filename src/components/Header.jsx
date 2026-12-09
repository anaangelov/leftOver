function Header({ title, goBack }) {
  return (
    <header className="header">
      <button className="back-button" aria-label="Back" onClick={goBack}>
        <svg className="icon" viewBox="0 0 24 24">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <h1 className="screen-title">{title}</h1>
    </header>
  );
}

export default Header;
