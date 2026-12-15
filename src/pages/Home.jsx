import React from 'react';
import '../styles/Home.css';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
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

      <div className="tagline">
        <h1>📱 PhoneGuru</h1>
        <p><em>“Confusion ho toh chinta mat karo, PhoneGuru se poochh lo!”</em></p>
      </div>

      <section className="intro">
        <h2>Kaun sa phone lena chahiye?</h2>
        <p>
          PhoneGuru aapki madad karta hai budget ke hisaab se best smartphone chunne mein.
          Chahe aap ₹10,000 ke andar phone dhundh rahe ho ya ₹20,000 se zyada,
          hum yahan aapke liye best options leke aaye hain.
        </p>
      </section>

      <section className="brands">
        <h3>Popular Brands</h3>
        <p>Sabse trusted aur famous brands jinke phones hum recommend karte hain:</p>
        <div className="brand-logos">
          <img src="/images/samsung.png" alt="Samsung Logo" title="Samsung" />
          <img src="/images/vivo.png" alt="Vivo Logo" title="Vivo" />
          <img src="/images/oppo.png" alt="Oppo Logo" title="Oppo" />
          <img src="/images/realme.png" alt="Realme Logo" title="Realme" />
          <img src="/images/iphone.png" alt="Apple Logo" title="Apple" />
        </div>
      </section>

      <footer>
        <p>© 2025 PhoneGuru | Humara mission: Aapke liye perfect phone dhundhna.</p>
        <p><em>“Smart decision, happy phone!”</em></p>
      </footer>
    </>
  );
}
