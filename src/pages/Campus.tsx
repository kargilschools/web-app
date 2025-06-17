import React from 'react';
import config from '../config.json';
import Gallery from '../components/Gallery';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Campus: React.FC = () => {
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Our Campus</h2>

      <Row className="mb-4">
        <Col md={6}>
          <Card className="p-3 shadow-sm">
            <Card.Body>
              <Card.Title>Campus Overview</Card.Title>
              <Card.Text>
                Our school campus features spacious classrooms, modern labs, sports facilities, and a serene environment designed to nurture learning and creativity. Safety and accessibility are our priorities.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="p-3 shadow-sm">
            <Card.Body>
              <Card.Title>Facilities</Card.Title>
              <ul className="small">
                <li>75 Classrooms</li>
                <li>3 Science Labs</li>
                <li>2 Libraries</li>
                <li>Sports Grounds</li>
                <li>Dining Hall (250 seats)</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <h3 className="text-center mb-4">Photo Gallery</h3>
      <Gallery images={config.galleryImages} />
    </Container>
  );
};

export default Campus;
