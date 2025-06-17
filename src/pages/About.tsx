import React from 'react';
import config from '../config.json';
import { Container, Row, Col, Card } from 'react-bootstrap';
import StaffCards from '../components/StaffCards';

const About: React.FC = () => {
  const { description, mission, vision, history } = config.school;

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">About Us</h2>
      <Row className="mb-4">
        <Col md={6}>
          <Card className="mb-3 shadow-sm">
            <Card.Body>
              <Card.Title>Mission</Card.Title>
              <Card.Text>{mission}</Card.Text>
            </Card.Body>
          </Card>
          <Card className="mb-3 shadow-sm">
            <Card.Body>
              <Card.Title>Vision</Card.Title>
              <Card.Text>{vision}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="mb-3 shadow-sm">
            <Card.Body>
              <Card.Title>History</Card.Title>
              <Card.Text>{history}</Card.Text>
            </Card.Body>
          </Card>
          <Card className="mb-3 shadow-sm">
            <Card.Body>
              <Card.Title>Description</Card.Title>
              <Card.Text>{description}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <h3 className="text-center mt-5">Our Staff</h3>
      <StaffCards staff={config.staff} />
    </Container>
  );
};

export default About;
