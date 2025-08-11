import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import classes from '../css/WhyChooseUs.module.css';

function WhyChooseUs() {
  const features = [
    {
      title: 'Handpicked Destinations',
      description:
        'We carefully curate every destination to ensure an unforgettable experience that blends culture, comfort, and discovery.',
    },
    {
      title: 'Comfortable Travel',
      description:
        'Enjoy safe and seamless journeys with our well-maintained vehicles and thoughtfully designed itineraries.',
    },
    {
      title: 'Friendly Guides',
      description:
        'Our expert guides don’t just inform — they connect, entertain, and make every moment more meaningful.',
    },
    {
      title: 'Custom Tour Packages',
      description:
        'We understand your unique needs and offer tailor-made tours that fit your time, budget, and preferences.',
    },
    {
      title: '100% Safe & Secure Booking',
      description:
        'Book with confidence! Our secure booking system ensures your personal and payment information is always protected.',
    },
  ];

  return (
    <section className={classes.whySection}>
      <Container className="py-5">
        <h2 className={classes.heading}>Why Choose Us?</h2>
        <Row className="mt-4">
          {features.map((feature, index) => (
            <Col md={6} lg={4} key={index} className="mb-4">
              <Card className={classes.card}>
                <Card.Body>
                  <Card.Title className={classes.title}>{feature.title}</Card.Title>
                  <Card.Text className={classes.text}>{feature.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default WhyChooseUs;
