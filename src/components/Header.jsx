// src/components/Header.jsx
function Header({ darkMode, toggleDark }) {
  return (
    <header className="header">
      <h1>Where in the world?</h1>
      <button
        className="theme-toggle"
        onClick={toggleDark}
        aria-label="Toggle dark mode"
      >
        {darkMode ? '☀ Light Mode' : '🌙 Dark Mode'}
      </button>
    </header>
  );
}

export default Header;