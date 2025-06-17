import React from 'react';
import { Container, Row, Col, Card, Table, ListGroup } from 'react-bootstrap';
import config from '../config.json';

const Disclosure: React.FC = () => {
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Mandatory Public Disclosure</h2>

      <Row className="mb-4">
        <Col md={6}>
          <Card className="mb-3 shadow-sm">
            <Card.Body>
              <Card.Title>School Details</Card.Title>
              <Card.Text><strong>Name:</strong> {config.school.name}</Card.Text>
              <Card.Text><strong>Affiliation No:</strong> 123456</Card.Text>
              <Card.Text><strong>Affiliation Validity:</strong> 2020 - 2025</Card.Text>
              <Card.Text><strong>Principal:</strong> John Doe, M.Ed, B.Ed</Card.Text>
              <Card.Text><strong>Address:</strong> {config.contact.address}</Card.Text>
              <Card.Text><strong>Phone:</strong> {config.contact.phone}</Card.Text>
              <Card.Text><strong>Email:</strong> {config.contact.email}</Card.Text>
            </Card.Body>
          </Card>

          <Card className="mb-3 shadow-sm">
            <Card.Body>
              <Card.Title>Fee Structure</Card.Title>
              <Card.Text>Annual fee: ₹50,000 | Term fee: ₹25,000 | Transport: ₹1,500/month</Card.Text>
            </Card.Body>
          </Card>

          <Card className="mb-3 shadow-sm">
            <Card.Body>
              <Card.Title>Academic Calendar</Card.Title>
              <Card.Text>Session starts: April | Summer Break: May-June | Winter Break: December</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="mb-3 shadow-sm">
            <Card.Body>
              <Card.Title>Teaching Staff</Card.Title>
              <Card.Text>Total Teachers: 50 | Student-Teacher Ratio: 25:1</Card.Text>
              <Card.Text>All staff hold B.Ed or equivalent degrees.</Card.Text>
            </Card.Body>
          </Card>

          <Card className="mb-3 shadow-sm">
            <Card.Body>
              <Card.Title>Infrastructure & Safety</Card.Title>
              <Card.Text>3 Science Labs, 2 Libraries, Sports Complex</Card.Text>
              <Card.Text>Fire & Building Safety Certified, Clean Drinking Water Available</Card.Text>
            </Card.Body>
          </Card>

          <Card className="mb-3 shadow-sm">
            <Card.Body>
              <Card.Title>Activities & Facilities</Card.Title>
              <Card.Text>Transport, Music, Art, Dance, Sports, Clubs, Field Trips</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body>
          <Card.Title>Documents & Certificates</Card.Title>
          <ListGroup variant="flush">
            <ListGroup.Item action href="/assets/affiliation.pdf" target="_blank">CBSE Affiliation Certificate</ListGroup.Item>
            <ListGroup.Item action href="/assets/society-registration.pdf" target="_blank">Society Registration Certificate</ListGroup.Item>
            <ListGroup.Item action href="/assets/noc.pdf" target="_blank">NOC from State Government</ListGroup.Item>
            <ListGroup.Item action href="/assets/recognition.pdf" target="_blank">Recognition Certificate</ListGroup.Item>
            <ListGroup.Item action href="/assets/building-safety.pdf" target="_blank">Building Safety Certificate</ListGroup.Item>
            <ListGroup.Item action href="/assets/fire-safety.pdf" target="_blank">Fire Safety Certificate</ListGroup.Item>
            <ListGroup.Item action href="/assets/water-sanitation.pdf" target="_blank">Water and Sanitation Certificate</ListGroup.Item>
            <ListGroup.Item action href="/assets/deo-certification.pdf" target="_blank">DEO/Self-Certification</ListGroup.Item>
          </ListGroup>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Disclosure;