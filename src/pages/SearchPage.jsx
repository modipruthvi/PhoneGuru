import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/SearchPage.css';

const SearchPage = () => {
  const [brand, setBrand] = useState('');
  const [budget, setBudget] = useState('');
  const [filtered, setFiltered] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setHasSearched(true);
    setError('');

    if (!brand || !budget) {
      setError('⚠️ Kripya company aur budget dono select kijiye.');
      setFiltered([]);
      return;
    }

    setLoading(true);
    try {
      const [min, max] = budget.split('-').map(Number);
      const params = new URLSearchParams();
      params.append('brand', brand);
      params.append('maxPrice', String(max));

      const url = `https://phoneguru-backend-65ab.onrender.com/phones/search?${params.toString()}`;
      const res = await fetch(url);

      if (!res.ok) throw new Error(`Server responded ${res.status}`);

      const data = await res.json();
      const result = data.filter(phone => Number(phone.price) >= min);
      setFiltered(result);
    } catch (err) {
      console.error('Fetch error:', err);
      setError('❌ Server se data laane mein problem aayi. Server chal raha hai kya?');
      setFiltered([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <header>
        <nav>
          <div><strong>📱 PhoneGuru</strong></div>
          <div>
            <Link to="/">🏠 Home</Link>
            <Link to="/search">🔍 Search</Link>
            <Link to="/phonecompare">📊 Phone Compare</Link>
            <Link to="/login">🔑 Login</Link>
            <Link to="/feedback">✍️ Feedback</Link>
            <Link to="/profile">👤 Profile</Link>
          </div>
        </nav>
      </header>

      <div className="line">
        📲 PhoneGuru ke saath sahi phone chuno, budget bhi bachega, khushi bhi milegi!
      </div>

      <main>
        <h2 className="title">🔍 Apna company aur budget select kijiye:</h2>

        <div className="search-controls">
          <select value={brand} onChange={e => setBrand(e.target.value)}>
            <option value="">-- Select Brand --</option>
            <option>Samsung</option>
            <option>Vivo</option>
            <option>Oppo</option>
            <option>Realme</option>
            <option>iphone</option>
          </select>

          <select value={budget} onChange={e => setBudget(e.target.value)}>
            <option value="">-- Budget Range chune --</option>
            <option value="5000-10000">₹5,000 - ₹10,000</option>
            <option value="10001-20000">₹10,001 - ₹20,000</option>
            <option value="20001-40000">₹20,001 - ₹40,000</option>
            <option value="40001-80000">₹40,001 - ₹80,000</option>
            <option value="80001-150000">₹80,001 - ₹1,50,000</option>
          </select>

          <button onClick={handleSearch}>Search</button>
        </div>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        {loading && <p>⏳ Searching...</p>}

        {filtered.length > 0 && (
          <p>🔎 {filtered.length} phone(s) found</p>
        )}

        <div className="phone-grid">
          {filtered.map(phone => (
            <div key={phone._id || phone.name} className="phone-card">
              <img
                src={phone.image || '/placeholder.png'}
                alt={phone.model || phone.name}
                style={{ width: "200px", height: "200px", objectFit: "contain", borderRadius: "10px" }} // 👈 size chhota kiya
              />
              <h3>{phone.brand} {phone.model || phone.name}</h3>
              <p>₹{phone.price}</p>
              {phone.specs && <p>{phone.specs}</p>}
              {phone.tip && <p>💡 {phone.tip}</p>}
              {phone.description && <p>{phone.description}</p>}
            </div>
          ))}
        </div>

        {hasSearched && filtered.length === 0 && !error && !loading && (
          <p>😕 Koi matching phone nahi mila.</p>
        )}
      </main>
    </div>
  );
};

export default SearchPage;