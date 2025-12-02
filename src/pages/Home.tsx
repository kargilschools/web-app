import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import HeroBanner from '../components/HeroBanner';
import config from '../config.json';

const highlightCards = [
  {
    title: 'Safe & Certified Infrastructure',
    copy: 'G+2 academic block, CCTV coverage, fire certification, and RO-enabled hydration points.',
  },
  {
    title: 'Holistic Learning Pathways',
    copy: 'STEM labs, language studios, arts & athletics programs, and immersive clubs.',
  },
  {
    title: 'Community & Values',
    copy: 'Mentorship, social outreach, and leadership councils that nurture empathy and pride.',
  },
];

const promiseList = [
  'Transparent parent communication and assessment cycles.',
  'Dedicated counsellor and wellness programs for socio-emotional care.',
  'Digital literacy and experiential learning embedded across grades.',
  'Scholarships and support for meritorious students.',
];

const upcomingHighlights = [
  { label: 'Admissions Helpdesk', value: 'Open Mon-Sat, 9 AM - 4 PM' },
  { label: 'Next Campus Tour', value: 'Every Saturday, 11 AM' },
  { label: 'Academic Session', value: 'April 2026' },
];

const Home: React.FC = () => {
  const missionBlurb = config.school.description
    .split('.')
    .map((sentence) => sentence.trim())
    .filter(Boolean)
    .slice(0, 2)
    .join('. ');

  return (
    <div className="home-page">
      <HeroBanner
        bg="/assets/bg-hero.jpeg"
        logo={config.school.logo}
        motto={config.school.motto}
      />

      <Container className="py-5">
        <Row className="gy-4">
          {highlightCards.map((card) => (
            <Col md={4} key={card.title}>
              <Card className="card-accent h-100">
                <Card.Body>
                  <div className="about-badge text-uppercase">Why Families Choose Us</div>
                  <h4 className="mt-3">{card.title}</h4>
                  <p className="text-muted">{card.copy}</p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      <Container className="py-5">
        <Row className="align-items-center gy-4">
          <Col md={6}>
            <div className="page-hero p-4 p-md-5">
              <div className="page-hero__eyebrow">Mission In Action</div>
              <h2 className="page-hero__title">Education rooted in values & innovation</h2>
              <p className="page-hero__subtitle">{missionBlurb}.</p>
              <Link to="/about" className="btn btn-outline-light px-4 mt-3">
                Discover Our Story
              </Link>
            </div>
          </Col>
          <Col md={6}>
            <Card className="card-accent h-100">
              <Card.Body>
                <div className="about-badge text-uppercase">Our Promise</div>
                <ul className="list-check mt-4">
                  {promiseList.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <Container className="py-5">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div>
            <div className="about-badge text-uppercase">Upcoming</div>
            <h3 className="mt-2 mb-0">Stay updated with campus life</h3>
          </div>
          <Link to="/calendar" className="btn btn-gradient px-4">
            View Calendar
          </Link>
        </div>
        <div className="info-grid">
          {upcomingHighlights.map((item) => (
            <div className="info-card" key={item.label}>
              <div className="info-card__label">{item.label}</div>
              <div className="info-card__value">{item.value}</div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Home;
