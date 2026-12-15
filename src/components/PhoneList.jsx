import React, { useEffect, useState } from 'react';

const PhoneList = () => {
  const [phones, setPhones] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/phones')
      .then(res => res.json())
      .then(data => setPhones(data));
  }, []);

  return (
    <div>
      <h2>Available Phones</h2>
      <ul>
        {phones.map(phone => (
          <li key={phone._id}>
            <strong>{phone.brand}</strong> - {phone.model} | ₹{phone.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PhoneList;