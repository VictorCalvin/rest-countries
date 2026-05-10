// src/components/SearchBar.jsx
function SearchBar({ search, setSearch }) {
  return (
    <div className="search-bar">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        placeholder="Search for a country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Search for a country"
      />
    </div>
  );
}

export default SearchBar;