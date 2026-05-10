// src/components/CountryCard.jsx
import { useNavigate } from 'react-router-dom';

function CountryCard({ country }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/country/${country.cca3}`);
  };

  return (
    <div
      className="country-card"
      onClick={handleClick}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${country.name.common}`}
    >
      <img
        src={country.flags.svg}
        alt={`Flag of ${country.name.common}`}
        className="card-flag"
      />
      <div className="card-info">
        <h2>{country.name.common}</h2>
        <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
        <p><strong>Region:</strong> {country.region}</p>
        <p><strong>Capital:</strong> {country.capital?.[0] || 'N/A'}</p>
      </div>
    </div>
  );
}

export default CountryCard;
