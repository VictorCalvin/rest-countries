// src/App.jsx
import { useState } from 'react';
import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Detail from './pages/Detail';
import './App.css';

function DetailRoute() {
  const { code } = useParams();

  return <Detail key={code} />;
}

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <BrowserRouter>
      <div className={`app ${darkMode ? 'dark' : ''}`}>
        <Header darkMode={darkMode} toggleDark={() => setDarkMode(!darkMode)} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/country/:code" element={<DetailRoute />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
