/* eslint-disable @next/next/no-img-element */
'use client';

import Link from 'next/link';
import { PropsWithChildren } from 'react';
import { Col, Container, Nav, Navbar, Row } from 'react-bootstrap';
import config from '@/src/config.json';
import { withBasePath } from '@/lib/urls';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/admissions', label: 'Admissions' },
  { path: '/campus', label: 'Campus' },
  { path: '/calendar', label: 'Calendar' },
  { path: '/disclosure', label: 'Mandatory Public Disclosure' },
];

const SiteLayoutClient = ({ children }: PropsWithChildren) => {
  const descriptionHighlights = config.school.descriptionHighlights ?? [];
  const logoSrc = withBasePath(config.school.logo);

  return (
    <div className="d-flex flex-column min-vh-100">
      <header className="site-header">
        <div className="site-topbar">
          <Container className="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <small className="text-white-50">
              Certified safe campus • Transparent governance • Inclusive education for Vaishali
            </small>
            <div className="d-flex flex-wrap gap-3 site-topbar__contacts">
              <a href={`tel:${config.contact.phone}`}>Call: {config.contact.phone}</a>
            </div>
          </Container>
        </div>
        <Navbar expand="lg" variant="dark" className="site-navbar">
          <Container>
            <Navbar.Brand as={Link} href="/" className="d-flex align-items-center gap-3">
              <img src={logoSrc} alt="logo" height="48" />
              <div>
                <div className="brand-name">{config.school.name}</div>
                <small className="brand-motto">{config.school.motto}</small>
              </div>
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="primary-nav" />
            <Navbar.Collapse id="primary-nav" className="site-navbar__collapse">
              <Nav className="ms-auto align-items-lg-center site-nav">
                {navLinks.map((link) => (
                  <Link href={link.path} key={link.path} className="site-nav-link nav-link">
                    {link.label}
                  </Link>
                ))}
                <Link href="/admissions" className="btn btn-gradient ms-lg-3">
                  Apply Now
                </Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </header>

      <main className="flex-grow-1">{children}</main>

      <footer className="site-footer mt-auto pt-5 pb-4">
        <Container>
          <Row className="gy-4">
            <Col md={4}>
              <div className="footer-brand">
                <img src={logoSrc} alt="logo" height="50" className="mb-3" />
                <h5>{config.school.name}</h5>
                <p className="text-white-50">
                  Nurturing young citizens through safe infrastructure, purposeful teaching, and deep-rooted
                  community values.
                </p>
              </div>
            </Col>
            <Col md={4}>
              <h6 className="text-uppercase footer-heading">Campus Highlights</h6>
              <ul className="footer-list">
                {(descriptionHighlights.length
                  ? descriptionHighlights
                  : [
                      'Certified G+2 academic block',
                      'Fire & water safety compliant',
                      'Learner-friendly labs and libraries',
                    ]
                )
                  .slice(0, 3)
                  .map((item) => (
                    <li key={item}>{item}</li>
                  ))}
              </ul>
            </Col>
            <Col md={4}>
              <h6 className="text-uppercase footer-heading">Get In Touch</h6>
              <ul className="footer-list footer-contact">
                <li>{config.contact.address1}</li>
                <li>{config.contact.address2}</li>
                <li>{config.contact.address3}</li>
                <li>
                  Phone: <a href={`tel:${config.contact.phone}`}>{config.contact.phone}</a>
                </li>
                <li>
                  Email: <a href={`mailto:${config.contact.email}`}>{config.contact.email}</a>
                </li>
              </ul>
            </Col>
          </Row>
          <hr className="footer-divider" />
          <div className="d-flex flex-wrap justify-content-between align-items-center text-white-50 small">
            <span>
              © {new Date().getFullYear()} {config.school.name}. All rights reserved.
            </span>
            <div className="d-flex gap-3">
              <Link href="/disclosure">Compliance</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
};

export default SiteLayoutClient;
