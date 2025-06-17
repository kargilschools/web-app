import React from 'react';
import { Nav, Navbar, Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import config from '../config.json';

const Layout: React.FC<{children: React.ReactNode}> = ({ children }) => (
  <div className="d-flex flex-column min-vh-100">
    <Navbar bg="light" expand="lg" style={{ backgroundColor: config.colors.primary }}>
      <Container>
        <Navbar.Brand as={Link} to="/">
          <img src={config.school.logo} alt="logo" height="40" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/about">About</Nav.Link>
            <Nav.Link as={Link} to="/admissions">Admissions</Nav.Link>
            <Nav.Link as={Link} to="/campus">Campus</Nav.Link>
            <Nav.Link as={Link} to="/calendar">Calendar</Nav.Link>
            <Nav.Link as={Link} to="/disclosure">Disclosure</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>

    <main className="flex-grow-1">
      {children}
    </main>

    <footer className="text-white pt-5 pb-3" style={{ backgroundColor: '#222' }}>
      <Container>
        <Row>
          <Col md={4} className="mb-4">
            <img src={config.school.logo} alt="logo" height="60" className="mb-2" />
            <p className="small">
              The school is equipped with large buildings consisting of 75 well-ventilated classrooms, 3 science laboratories, 2 assembly halls, 2 libraries and a dining room which seats about 250 children.
            </p>
          </Col>
          <Col md={4} className="mb-4">
            <h5>Useful Links</h5>
            <ul className="list-unstyled small">
              <li><Link to="/about" className="text-white text-decoration-none">About</Link></li>
              <li><Link to="/admissions" className="text-white text-decoration-none">Admissions</Link></li>
              <li><Link to="/calendar" className="text-white text-decoration-none">Calendar</Link></li>
              <li><Link to="/disclosure" className="text-white text-decoration-none">Disclosure</Link></li>
            </ul>
          </Col>
          <Col md={4}>
            <h5>Contact Us</h5>
            <p className="small">
              <strong>{config.school.name}</strong><br />
              {config.contact.address}<br />
              Phone: {config.contact.phone}<br />
              Email: <a href={`mailto:${config.contact.email}`} className="text-white">{config.contact.email}</a>
            </p>
          </Col>
        </Row>
        <div className="text-center border-top pt-3 mt-3 small">
          © {new Date().getFullYear()} {config.school.name}
        </div>
      </Container>
    </footer>
  </div>
);

export default Layout;
