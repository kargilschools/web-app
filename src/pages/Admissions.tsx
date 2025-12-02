import React from 'react';
import config from '../config.json';
import { Container, Form, Button, Card, Row, Col } from 'react-bootstrap';

const Admissions: React.FC = () => {
  const formFields = config.admissions.formFields;
  const journeySteps = [
    'Schedule a campus tour or counselling call.',
    'Submit application form with supporting documents.',
    'Attend interaction / entrance readiness session.',
    'Complete admission formalities and onboarding.',
  ];

  const keyDates = [
    { label: 'Application Window', value: 'February 2026' },
    { label: 'Interaction Slots', value: 'Every Friday & Saturday' },
    { label: 'Document Helpdesk', value: 'Mon - Sat, 10 AM to 3 PM' },
  ];

  return (
    <Container className="my-5 admissions-page">
      <section className="page-hero p-4 p-md-5 mb-5">
        <div className="page-hero__eyebrow">Admissions</div>
        <h1 className="page-hero__title display-6">Join the Kargil International School family</h1>
        <p className="page-hero__subtitle">
          We welcome curious learners from diverse backgrounds. Share a few details and our admissions
          committee will guide you through the process.
        </p>
        <span className="badge-soft">{config.admissions.notice}</span>
      </section>

      <Row className="gy-4 align-items-stretch mb-5">
        <Col lg={5}>
          <Card className="card-accent h-100">
            <Card.Body>
              <div className="about-badge text-uppercase">Admission Journey</div>
              <p className="mt-3 text-muted">
                Our team walks parents through each milestone to keep the experience stress-free.
              </p>
              <ul className="list-check mt-3">
                {journeySteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={7}>
          <Card className="form-card h-100">
            <Card.Body>
              <div className="about-badge text-uppercase">Application Form</div>
              <p className="mt-3 text-muted">Fill in the details below to request an interaction slot.</p>
              <Form className="mt-4">
                {formFields.map((field) => (
                  <Form.Group key={field.name} className="mb-3">
                    <Form.Label>{field.label}</Form.Label>
                    <Form.Control type={field.type} placeholder={field.label} />
                  </Form.Group>
                ))}
                <div className="text-end">
                  <Button className="btn-gradient px-4" type="submit">
                    Submit Application
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <div className="info-grid">
        {keyDates.map((item) => (
          <div className="info-card" key={item.label}>
            <div className="info-card__label">{item.label}</div>
            <div className="info-card__value">{item.value}</div>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default Admissions;
