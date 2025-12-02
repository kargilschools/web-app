import React from 'react';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

interface HeroProps {
  bg: string;
  logo: string;
  motto: string;
}

const heroStats = [
  { label: 'Learners', value: '800+' },
  { label: 'Acre Campus', value: '5+' },
  { label: 'Clubs & Sports', value: '20' },
];

const HeroBanner: React.FC<HeroProps> = ({ bg, logo, motto }) => (
  <section className="hero-banner">
    <div
      className="hero-banner__bg"
      style={{ backgroundImage: `url(${process.env.PUBLIC_URL + bg})` }}
    />
    <div className="hero-banner__overlay" />
    <Container className="hero-banner__content">
      <div className="hero-banner__brand">
        <img src={process.env.PUBLIC_URL + logo} alt="Logo" />
        <small className="text-uppercase">Kargil International School</small>
      </div>
      <h1>{motto}</h1>
      <p>
        Learning spaces designed for safety, creativity, and compassion. We combine strong academics
        with values, technology, and real-world experiences that prepare every child for tomorrow.
      </p>
      <div className="hero-banner__actions">
        <Link to="/admissions" className="btn btn-outline-light px-4">
          Apply for 2025 Intake
        </Link>
        <Link to="/campus" className="btn btn-outline-light px-4">
          Explore Campus
        </Link>
      </div>
      <div className="hero-banner__stats">
        {heroStats.map((stat) => (
          <div key={stat.label} className="hero-banner__stat">
            <div className="hero-banner__stat-value">{stat.value}</div>
            <small>{stat.label}</small>
          </div>
        ))}
      </div>
    </Container>
  </section>
);

export default HeroBanner;
