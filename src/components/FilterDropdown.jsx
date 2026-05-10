// src/components/FilterDropdown.jsx
function FilterDropdown({ region, setRegion }) {
  return (
    <div className="filter-dropdown">
      <select
        value={region}
        onChange={(e) => setRegion(e.target.value)}
        aria-label="Filter by region"
      >
        <option value="">Filter by Region</option>
        <option value="Africa">Africa</option>
        <option value="Americas">Americas</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
      </select>
    </div>
  );
}

export default FilterDropdown;