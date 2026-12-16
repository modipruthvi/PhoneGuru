import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/PhoneComparePage.css';

const PhoneComparePage = () => {
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [comparisonResult, setComparisonResult] = useState([]);

  const brands = ['Samsung', 'Realme', 'Vivo', 'Oppo', 'iPhone'];

  const handleBrandChange = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter((b) => b !== brand));
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  };

  const handleCompare = async () => {
    if (selectedBrands.length !== 2) {
      alert("Please select exactly 2 brands for comparison!");
      return;
    }

    const [brand1, brand2] = selectedBrands;

    const response = await fetch(
      `https://phoneguru-backend-65ab.onrender.com/phones/compare?brand1=${brand1}&brand2=${brand2}&minPrice=${minPrice}&maxPrice=${maxPrice}`
    );
    const data = await response.json();
    setComparisonResult(data);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      {/* Navbar Start */}
      <header>
        <nav style={{ background: '#eee', padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
          <div><strong>📱 PhoneGuru</strong></div>
          <div>
            <Link to="/">🏠 Home</Link>
            <Link to="/search" style={{ marginLeft: "10px" }}>🔍 Search</Link>
            <Link to="/phonecompare" style={{ marginLeft: "10px" }}>📊 Phone Compare</Link>
            <Link to="/login" style={{ marginLeft: "10px" }}>🔑 Login</Link>
            <Link to="/feedback" style={{ marginLeft: "10px" }}>✍️ Feedback</Link>
            <Link to="/profile" style={{ marginLeft: "10px" }}>👤 Profile</Link>
          </div>
        </nav>
      </header>
      {/* Navbar End */}

      <h2>📱 Phone Comparison Tool</h2>

      <div>
        <h4>Select Brands:</h4>
        {brands.map((brand) => (
          <label key={brand} style={{ marginRight: '10px' }}>
            <input
              type="checkbox"
              value={brand}
              checked={selectedBrands.includes(brand)}
              onChange={() => handleBrandChange(brand)}
            />{' '}
            {brand}
          </label>
        ))}
      </div>

      <div style={{ marginTop: '10px' }}>
        <label>
          Min Price:
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            style={{ marginLeft: '5px', marginRight: '15px' }}
          />
        </label>
        <label>
          Max Price:
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            style={{ marginLeft: '5px' }}
          />
        </label>
        <button onClick={handleCompare} style={{ marginLeft: '20px', padding: '6px 12px' }}>
          🔍 Compare
        </button>
      </div>

      {comparisonResult.length > 0 && (
        <div style={{ marginTop: '30px' }}>
          <h3>🔄 Comparison Result</h3>
          <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr>
                <th>Phone</th>
                <th>Brand</th>
                <th>Price</th>
                <th>specs</th> {/* ✅ Added description column */}
              </tr>
            </thead>
            <tbody>
              {comparisonResult.map((phone) => (
                <tr key={phone._id}>
                  <td>{phone.name}</td>
                  <td>{phone.brand}</td>
                  <td>₹{phone.price}</td>
                  <td>{phone.specs}</td> {/* ✅ Show description */}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PhoneComparePage;
