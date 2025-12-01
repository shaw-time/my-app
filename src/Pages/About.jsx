import React from "react";
import './About.css';
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="about-page">

      <h1>About Us</h1>
      <p>We’re passionate about shoes — and even more passionate about helping you care for them.</p>

      <div className="about-card">
        <h2>Our Story</h2>
        <p>
          Founded with a love for craftsmanship and sustainability, our mission is to give every pair of shoes a second life. 
          Whether it's a luxury leather boot or your favorite sneakers, we believe every step matters.
        </p>
        <p>
          We started as a small team of shoe lovers and artisans, and have grown into a full-service platform offering care, 
          customization, and eco-friendly solutions for footwear of all kinds.
        </p>

        <h2>Why Choose Us?</h2>
        <p>✔️ Expert shoe care and restoration</p>
        <p>✔️ Personalized design services</p>
        <p>✔️ Fast, reliable delivery and pickup</p>
        <p>✔️ Commitment to sustainability and recycling</p>
      </div>

      <Link to="/register" className="register-link">Register</Link>
    </div>
  );
}

export default About;
