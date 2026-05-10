// src/pages/Home.jsx
import { useState, useEffect } from 'react';
import CountryCard from '../components/CountryCard';
import SearchBar from '../components/SearchBar';
import FilterDropdown from '../components/FilterDropdown';

function Home() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all?fields=name,capital,population,region,flags,cca3,borders')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then((data) => {
        setCountries(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filtered = countries.filter((country) => {
    const matchesSearch = country.name.common
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesRegion = region === '' || country.region === region;
    return matchesSearch && matchesRegion;
  });

  if (loading) return <p className="status-msg">Loading countries...</p>;
  if (error) return <p className="status-msg">Something went wrong: {error}</p>;

  return (
    <main className="home">
      <div className="controls">
        <SearchBar search={search} setSearch={setSearch} />
        <FilterDropdown region={region} setRegion={setRegion} />
      </div>
      <div className="country-grid">
        {filtered.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </main>
  );
}

export default Home;