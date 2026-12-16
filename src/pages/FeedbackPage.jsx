import React, { useState } from 'react';
import '../styles/Feedback.css'; 
import { Link } from 'react-router-dom';

const FeedbackPage = ({ user }) => {
  const [name, setName] = useState(user?.username || '');
  const [email, setEmail] = useState(user?.email || '');
  const [rating, setRating] = useState('');
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !rating || !feedback) {
      setError('⚠️ Sabhi fields bharna zaruri hai');
      setSuccess('');
      return;
    }

    try {
      const res = await fetch('https://phoneguru-backend-65ab.onrender.com/api/feedbacks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user: name,
          message: `Rating: ${rating} | Feedback: ${feedback}`
        })
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess('✅ Feedback successfully submitted!');
        setError('');
        // Reset form (optional)
        setRating('');
        setFeedback('');
        if (!user) setName('');
        if (!user) setEmail('');
      } else {
        setError(data.error || '⚠️ Server error. Please try again.');
        setSuccess('');
      }
    } catch (err) {
      console.error('Feedback error:', err);
      setError('⚠️ Server error. Please check backend or MongoDB');
      setSuccess('');
    }
  };

  return (
    <div className="feedback-wrapper">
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

      <div className="feedback-card">
        <h2>✍️ Aapka feedback dijiye</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {success && <p style={{ color: 'green' }}>{success}</p>}

        <form onSubmit={handleSubmit}>
          <label>Naam</label>
          <input
            type="text"
            placeholder="Aapka naam"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={!!user} // agar login hai to name edit nahi kar sakta
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="aap@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={!!user} // agar login hai to email edit nahi kar sakta
          />

          <label>Rating</label>
          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            required
          >
            <option value="">Select Rating</option>
            <option>⭐</option>
            <option>⭐⭐</option>
            <option>⭐⭐⭐</option>
            <option>⭐⭐⭐⭐</option>
            <option>⭐⭐⭐⭐⭐</option>
          </select>

          <label>Feedback</label>
          <textarea
            rows="4"
            placeholder="Aapke vichar yahan likhiye..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            required
          />

          <button type="submit">Feedback Submit Kare</button>
        </form>
      </div>

      <footer className="footer">
        <p>🤝 Trusted by thousands of phone buyers across India</p>
        <p>© 2025 PhoneGuru | Simplifying your choices</p>
      </footer>
    </div>
  );
};

export default FeedbackPage;
