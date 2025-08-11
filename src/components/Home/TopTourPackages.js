import React from 'react';
import { Card, Col, Row, Container, Button } from 'react-bootstrap';

function TopTourPackages() {
  const packages = [
    {
      title: 'Golden Triangle Tour',
      location: 'Delhi – Agra – Jaipur - Mahal',
      duration: '5 Days / 4 Nights',
      description: 'Explore India’s rich heritage, from the Taj Mahal to Jaipur’s royal palaces.',
      image: require('../img/golden-triangle.jpg'),
    },
    {
      title: 'Leh-Ladakh Adventure',
      location: 'Leh – Nubra – Pangong',
      duration: '8 Days / 7 Nights',
      description: 'Breathtaking mountain views, desert valleys, and high-altitude lakes.',
      image: require('../img/ladakh.avif'),
    },
    {
      title: 'Kerala Backwater Escape',
      location: 'Alleppey – Munnar – Kochi',
      duration: '6 Days / 5 Nights',
      description: 'Cruise through lush backwaters and relax in houseboats.',
      image: require('../img/kerala.webp'),
    },
  ];

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">🌏 Top Tour Packages</h2>
      <Row>
        {packages.map((pkg, idx) => (
          <Col md={4} key={idx} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Img variant="top" src={pkg.image} style={{ height:'20rem' }} />
              <Card.Body>
                <Card.Title>{pkg.title}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">{pkg.location}</Card.Subtitle>
                <Card.Text>{pkg.description}</Card.Text>
                <p><strong>Duration:</strong> {pkg.duration}</p>
                <Button variant="primary">View Details</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default TopTourPackages;
