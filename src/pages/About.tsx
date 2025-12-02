import React from 'react';
import config from '../config.json';
import { Container, Row, Col, Card } from 'react-bootstrap';
import StaffCards from '../components/StaffCards';

const About: React.FC = () => {
  const {
    description,
    mission,
    vision,
    history,
    descriptionHighlights = [],
    missionPoints = [],
    visionPoints = [],
  } = config.school;

  const firstPeriodIndex = description.indexOf('.');
  const heroBlurb = firstPeriodIndex >= 0 ? description.slice(0, firstPeriodIndex + 1) : description;
  const remainingDescription =
    firstPeriodIndex >= 0 ? description.slice(firstPeriodIndex + 1).trim() : '';

  const campusHighlights = descriptionHighlights.filter(Boolean);
  const missionList = missionPoints.filter(Boolean);
  const visionList = visionPoints.filter(Boolean);

  const quickFacts = [
  { label: 'Knowledge', value: 'Future-ready learning with coding, robotics & conceptual teaching' },
  { label: 'Integrity', value: 'Structured character-building modules fostering discipline & honesty' },
  { label: 'Excellence', value: 'Olympiad prep, skill labs & personalised academic mentoring' },
  // { label: 'Truth', value: 'Transparent assessment & continuous parent-teacher feedback cycles' },
  // { label: 'Trust', value: 'Safe, monitored campus with trained faculty & child-safety systems' },
  // { label: 'Triumph', value: 'Recognition programs celebrating academic & co-curricular success' },
];

  return (
    <Container className="my-5 about-page">
      <section className="about-hero p-4 p-md-5 rounded-4 shadow-sm mb-5">
        <small className="text-uppercase fw-semibold text-light opacity-75">Our Story</small>
        <h1 className="display-6 text-white mt-2 mb-3">Inside Kargil International School</h1>
        <p className="lead text-white-50 mb-4">{heroBlurb}</p>
        <div className="about-hero__facts">
          {quickFacts.map((fact) => (
            <div className="about-hero__fact" key={fact.label}>
              <div className="about-hero__fact-value">{fact.value}</div>
              <small className="text-uppercase">{fact.label}</small>
            </div>
          ))}
        </div>
      </section>

      <Row className="gy-4 mb-4">
        <Col lg={8}>
          <Card className="about-card h-100">
            <Card.Body>
              <div className="about-badge text-uppercase">Campus Description</div>
              {remainingDescription && (
                <p className="text-muted mt-3">{remainingDescription}</p>
              )}
              {campusHighlights.length > 0 && (
                <ul className="about-highlight-list mt-3">
                  {campusHighlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </Card.Body>
          </Card>
        </Col>
        <Col lg={4}>
          <Card className="about-card about-history h-100">
            <Card.Body>
              <div className="about-badge text-uppercase">Our History</div>
              <p className="mt-3 mb-0">{history}</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="gy-4 mb-5">
        <Col md={6}>
          <Card className="about-card h-100">
            <Card.Body>
              <div className="about-badge text-uppercase">Mission</div>
              <p className="text-muted mt-3">
                The commitments that guide every classroom, corridor, and club.
              </p>
              {missionList.length > 0 ? (
                <ul className="about-highlight-list mt-3">
                  {missionList.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <Card.Text>{mission}</Card.Text>
              )}
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="about-card h-100">
            <Card.Body>
              <div className="about-badge text-uppercase">Vision</div>
              <p className="text-muted mt-3">
                The future-ready experience we want every learner to enjoy.
              </p>
              {visionList.length > 0 ? (
                <ul className="about-highlight-list mt-3">
                  {visionList.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <Card.Text>{vision}</Card.Text>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <h3 className="text-center mt-5 mb-4">Our Staff</h3>
      <StaffCards staff={config.staff} />
    </Container>
  );
};

export default About;
