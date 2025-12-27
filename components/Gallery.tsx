/* eslint-disable @next/next/no-img-element */
'use client';

import { Col, Row } from 'react-bootstrap';
import { withBasePath } from '@/lib/urls';

interface GalleryProps {
  images: string[];
  titlePrefix?: string;
}

const resolveSrc = (path: string) => {
  if (path.startsWith('http')) return path;
  return withBasePath(path);
};

const Gallery = ({ images, titlePrefix = 'Gallery' }: GalleryProps) => (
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
