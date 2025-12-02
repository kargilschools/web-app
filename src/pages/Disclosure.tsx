import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import config from '../config.json';

const Disclosure: React.FC = () => {
  const contactAddress = `${config.contact.address1}, ${config.contact.address2} ${config.contact.address3}`;

  const documents = [
    { title: 'Building Safety Certificate', href: '/assets/docs/building.pdf', meta: 'Issued Dec 2025' },
    { title: 'Fire Safety Certificate', href: '/assets/docs/fire.pdf', meta: 'Valid for AY 2025-26' },
    {
      title: 'Water & Sanitation Certificate',
      href: '/assets/docs/water_sanitisation.pdf',
      meta: 'Potable water + restrooms',
    },
    { title: 'Water Test Report', href: '/assets/docs/water_test.pdf', meta: 'Lab-tested quality' },
  ];

  const essentials = [
    { label: 'School Name', value: config.school.name },
    { label: 'Trust', value: 'Shri. Mahendra Jha Educational and Charitable Trust' },
    { label: 'Principal', value: 'Ankit Jha, B.Ed' },
    { label: 'Email', value: config.contact.email },
  ];

  const compliance = [
    'G+2 academic block certified for structural safety',
    'Fire safety equipment serviced annually',
    'RO-based water purification with quarterly testing',
    'Separate sanitation facilities for different sections',
  ];

  return (
    <Container className="my-5 disclosure-page">
      <section className="page-hero p-4 p-md-5 mb-5">
        <div className="page-hero__eyebrow">Transparency</div>
        <h1 className="page-hero__title display-6">Mandatory Public Disclosure</h1>
        <p className="page-hero__subtitle">
          Our campus meets every safety and compliance requirement laid down by the education board and
          local authorities. Key certificates are updated annually and made available for families.
        </p>
      </section>

      <Row className="gy-4 mb-5">
        <Col md={6}>
          <Card className="card-accent h-100">
            <Card.Body>
              <div className="about-badge text-uppercase">Essential Details</div>
              <ul className="list-unstyled mt-4 mb-0">
                {essentials.map((item) => (
                  <li key={item.label} className="mb-3">
                    <small className="text-uppercase text-muted">{item.label}</small>
                    <div className="fw-semibold text-dark">{item.value}</div>
                  </li>
                ))}
                <li className="mb-3">
                  <small className="text-uppercase text-muted">Campus Address</small>
                  <div className="fw-semibold text-dark">{contactAddress}</div>
                </li>
                <li>
                  <small className="text-uppercase text-muted">Phone</small>
                  <div className="fw-semibold text-dark">{config.contact.phone}</div>
                </li>
              </ul>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="card-accent h-100">
            <Card.Body>
              <div className="about-badge text-uppercase">Compliance Snapshot</div>
              <p className="mt-3 text-muted">
                Certificates are displayed on campus notice boards and refreshed on this page after every
                renewal.
              </p>
              <ul className="list-check mt-4">
                {compliance.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="card-accent">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
            <div>
              <div className="about-badge text-uppercase">Documents & Certificates</div>
              <p className="mt-2 mb-0 text-muted">View or download the latest approvals.</p>
            </div>
            <span className="badge-soft">Last updated: Dec 2025</span>
          </div>
          <div className="document-grid">
            {documents.map((doc) => (
              <a
                key={doc.title}
                className="document-card"
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="document-card__title">{doc.title}</div>
                <div className="document-card__meta">{doc.meta}</div>
              </a>
            ))}
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Disclosure;
