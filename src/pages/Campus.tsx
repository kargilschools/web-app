import React from 'react';
import config from '../config.json';
import Gallery from '../components/Gallery';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Campus: React.FC = () => {
  const facilityHighlights = [
    {
      title: 'Academic Block',
      copy:
        'Certified G+2 construction with naturally lit classrooms, smart boards, and ventilated corridors for uninterrupted learning.',
      points: ['75 classrooms', 'Dedicated foundation wing', 'Collaborative breakout zones'],
    },
    {
      title: 'Labs & Libraries',
      copy:
        'Science, math, and language labs paired with dual libraries that encourage experimentation, reading, and research.',
      points: ['3 science labs', 'Language & innovation lab', '2 libraries with 10k+ titles'],
    },
    {
      title: 'Student Wellbeing',
      copy:
        'Indoor and outdoor arenas, art studios, and performing spaces that support fitness, creativity, and socio-emotional growth.',
      points: ['Sports ground & courts', 'Art & music studios', 'Infirmary & counsellor desk'],
    },
  ];

  const safetyHighlights = [
    'Fire safety certification from the District Fire Office',
    'Annual maintenance of RO-based water systems',
    'Separate sanitation facilities for different wings',
    'CCTV-enabled entry, exit, and corridors',
  ];

  return (
    <Container className="my-5 campus-page">
      <section className="page-hero p-4 p-md-5 mb-5">
        <div className="page-hero__eyebrow">Campus</div>
        <h1 className="page-hero__title display-6">A future-ready campus in Vaishali</h1>
        <p className="page-hero__subtitle">
          Every block at Kargil International School has been thoughtfully planned— blending structural
          safety, modern pedagogy, and warm, child-friendly interiors.
        </p>
      </section>

      <Row className="gy-4 mb-5">
        {facilityHighlights.map((item) => (
          <Col md={4} key={item.title}>
            <Card className="card-accent h-100">
              <Card.Body>
                <div className="about-badge text-uppercase">{item.title}</div>
                <p className="mt-3 text-muted">{item.copy}</p>
                <ul className="list-check mt-3">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Card className="card-accent mb-5">
        <Card.Body>
          <Row className="align-items-center">
            <Col md={6}>
              <div className="about-badge text-uppercase">Safety & Wellbeing</div>
              <h3 className="mt-3">Certifications & protocols we are proud of</h3>
              <p className="text-muted">
                Our infrastructure meets every statutory requirement mandated for modern schools and is
                audited each academic year.
              </p>
            </Col>
            <Col md={6}>
              <ul className="list-check mt-3">
                {safetyHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      <h3 className="text-center mb-4">Photo Gallery</h3>
      <Gallery images={config.galleryImages} titlePrefix="Campus Glimpse" />
    </Container>
  );
};

export default Campus;
