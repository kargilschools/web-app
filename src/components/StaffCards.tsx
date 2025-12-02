// StaffCards.tsx
import React from 'react';
import { Card, Col, Row } from 'react-bootstrap';

interface Staff {
  name: string;
  role: string;
  photo: string;
}

const StaffCards: React.FC<{ staff: Staff[] }> = ({ staff }) => (
  <Row className="g-4">
    {staff.map((member) => (
      <Col xs={12} md={6} lg={4} key={member.name}>
        <Card className="staff-card h-100 text-center">
          <div className="staff-card__avatar">
            <img
              src={member.photo.startsWith('http') ? member.photo : `${process.env.PUBLIC_URL}${member.photo}`}
              alt={member.name}
            />
          </div>
          <Card.Body>
            <Card.Title>{member.name}</Card.Title>
            <Card.Text className="text-muted">{member.role}</Card.Text>
          </Card.Body>
        </Card>
      </Col>
    ))}
  </Row>
);

export default StaffCards;
