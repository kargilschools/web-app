import React from 'react';
import config from '../config.json';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';

const Contact: React.FC = () => {
  const { phone, email, address1, address2, address3 } = config.contact;
  const addressLines = [address1, address2, address3].filter(Boolean);

  const quickFacts = [
    { label: 'Office Hours', value: 'Mon - Sat, 9:00 AM - 4:00 PM' },
    { label: 'Campus Access', value: 'Visitor pass & prior appointment' },
    { label: 'Transport Helpdesk', value: '+91-8797203259' },
  ];

  return (
    <Container className="my-5 contact-page">
      <section className="page-hero p-4 p-md-5 mb-5">
        <div className="page-hero__eyebrow">Connect</div>
        <h1 className="page-hero__title display-6">We would love to hear from you</h1>
        <p className="page-hero__subtitle">
          Reach out for admission enquiries, campus visits, collaborations, or community initiatives.
          Our team ensures every question gets a thoughtful response.
        </p>
        <div className="d-flex flex-wrap gap-3">
          <span className="badge-soft">Trusted by Vaishali families</span>
          <span className="badge-soft">Certified safe campus</span>
        </div>
      </section>

      <Row className="gy-4 align-items-stretch mb-5">
        <Col lg={5}>
          <Card className="card-accent contact-card h-100">
            <Card.Body>
              <div className="about-badge text-uppercase">Reach Us</div>
              <p className="mt-3 mb-4 text-muted">
                The administrative block is open throughout the week (except public holidays) to guide
                parents, students, and well-wishers.
              </p>
              <div className="contact-pill mb-3">
                <div>
                  <strong>Call Us</strong>
                  <span>{phone}</span>
                </div>
              </div>
              <div className="contact-pill mb-3">
                <div>
                  <strong>Email</strong>
                  <span>{email}</span>
                </div>
              </div>
              <div className="contact-pill">
                <div>
                  <strong>Campus Address</strong>
                  <span>{address1}</span>
                </div>
              </div>
              <ul className="list-check mt-4">
                {addressLines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={7}>
          <Card className="form-card h-100">
            <Card.Body>
              <div className="about-badge text-uppercase">Write To Us</div>
              <p className="mt-3 text-muted">
                Share your query and we will respond within two business days.
              </p>
              <Form className="mt-4">
                <Row className="g-3">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control type="text" placeholder="Your name" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label>Contact Number</Form.Label>
                      <Form.Control type="tel" placeholder="+91-9876543210" />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mt-3">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="name@example.com" />
                </Form.Group>
                <Form.Group className="mt-3">
                  <Form.Label>Message</Form.Label>
                  <Form.Control as="textarea" rows={4} placeholder="How can we support you?" />
                </Form.Group>
                <div className="text-end mt-4">
                  <Button type="submit" className="btn-gradient px-4">
                    Send Message
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <div className="info-grid">
        {quickFacts.map((item) => (
          <div className="info-card" key={item.label}>
            <div className="info-card__label">{item.label}</div>
            <div className="info-card__value">{item.value}</div>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default Contact;
