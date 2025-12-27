/* eslint-disable @next/next/no-img-element */
'use client';

import { Card, Col, Row } from 'react-bootstrap';
import { withBasePath } from '@/lib/urls';

interface Staff {
  name: string;
  role: string;
  photo: string;
}

const StaffCards = ({ staff }: { staff: Staff[] }) => (
  <Row className="g-4">
    {staff.map((member) => {
      const photoSrc = member.photo.startsWith('http') ? member.photo : withBasePath(member.photo);

      return (
        <Col xs={12} md={6} lg={4} key={member.name}>
          <Card className="staff-card h-100 text-center">
            <div className="staff-card__avatar">
              <img src={photoSrc} alt={member.name} />
            </div>
            <Card.Body>
              <Card.Title>{member.name}</Card.Title>
              <Card.Text className="text-muted">{member.role}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      );
    })}
  </Row>
);

export default StaffCards;
