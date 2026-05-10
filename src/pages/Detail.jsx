// src/pages/Detail.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function Detail() {
  const { code } = useParams();
  const navigate = useNavigate();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${name}?fullText=true&fields=name,capital,population,region,subregion,flags,tld,currencies,languages,borders`)
      .then((res) => {
        if (!res.ok) throw new Error('Country not found');
        return res.json();
      })
      .then((data) => {
        setCountry(data[0]);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [code]);

  if (loading) return <p className="status-msg">Loading...</p>;
  if (error) return <p className="status-msg">{error}</p>;

  const {
    flags,
    name: countryName,
    population,
    region,
    subregion,
    capital,
    tld,
    currencies,
    languages,
    borders,
  } = country;

  const currencyList = currencies
    ? Object.values(currencies).map((c) => c.name).join(', ')
    : 'N/A';

  const languageList = languages
    ? Object.values(languages).join(', ')
    : 'N/A';

  const topLevelDomain = tld ? tld.join(', ') : 'N/A';

  return (
    <main className="detail">
      <button
        className="btn-back"
        onClick={() => navigate(-1)}
        aria-label="Go back"
      >
        ← Back
      </button>

      <div className="detail-content">
        <img
          src={flags.svg}
          alt={`Flag of ${countryName.common}`}
          className="detail-flag"
        />

        <div className="detail-info">
          <h2>{countryName.common}</h2>

          <div className="detail-columns">
            <div className="detail-col">
              <p><strong>Population:</strong> {population.toLocaleString()}</p>
              <p><strong>Region:</strong> {region}</p>
              <p><strong>Sub Region:</strong> {subregion || 'N/A'}</p>
              <p><strong>Capital:</strong> {capital?.[0] || 'N/A'}</p>
            </div>
            <div className="detail-col">
              <p><strong>Top Level Domain:</strong> {topLevelDomain}</p>
              <p><strong>Currencies:</strong> {currencyList}</p>
              <p><strong>Languages:</strong> {languageList}</p>
            </div>
          </div>

          {borders && borders.length > 0 && (
            <div className="border-countries">
              <strong>Border Countries:</strong>
              <div className="border-tags">
                {borders.map((border) => (
                  <button
                    key={border}
                    className="border-tag"
                    onClick={() => {
                        fetch(`https://restcountries.com/v3.1/alpha/${border}`)
                        .then((res) => {
                          if (!res.ok) throw new Error('Country not found');
                          return res.json();
                        })
                        .then((data) => {
                          navigate(`/country/${data[0].cca3}`);
                        });
                    }}
                  >
                    {border}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default Detail;
