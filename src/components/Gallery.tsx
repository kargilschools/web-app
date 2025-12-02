// Gallery.tsx
import React from 'react';
import { Row, Col } from 'react-bootstrap';

interface GalleryProps {
  images: string[];
  titlePrefix?: string;
}

const baseUrl = process.env.PUBLIC_URL || '';
const resolveSrc = (path: string) => {
  if (path.startsWith('http')) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${baseUrl}${normalized}`;
};

const Gallery: React.FC<GalleryProps> = ({ images, titlePrefix = 'Gallery' }) => (
  <Row className="g-4 gallery-grid">
    {images.map((src, i) => {
      const label = `${titlePrefix} ${String(i + 1).padStart(2, '0')}`;
      return (
        <Col xs={6} md={4} key={`${src}-${i}`}>
          <div className="gallery-tile">
            <img src={resolveSrc(src)} alt={label} className="gallery-image" />
            <span className="gallery-tile__label">{label}</span>
          </div>
        </Col>
      );
    })}
  </Row>
);

export default Gallery;
