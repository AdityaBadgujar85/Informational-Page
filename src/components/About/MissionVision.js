import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import classes from '../css/MissionVision.module.css';

function MissionVision() {
  return (
    <section className={classes.missionSection}>
      <Container className="py-5">
        <h2 className={classes.heading}>Our Mission & Vision</h2>
        <Row className="mt-4">
          <Col md={6}>
            <Card className={classes.card}>
                <Card.Img src={require('../img/missionImg.png')} style={{height:'30rem', borderRadius:'1rem'}}/>
              <Card.Body>
                <Card.Title className={classes.title}>Mission</Card.Title>
                <Card.Text className={classes.text}>
                  To connect people with unforgettable travel experiences that inspire, educate, and create lasting memories. We aim to turn every journey into a story worth telling.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6}>
            <Card className={classes.card}>
                <Card.Img src={require('../img/visionImg.jpeg')} style={{height:'30rem', borderRadius:'1rem'}}/>
              <Card.Body>
                <Card.Title className={classes.title}>Vision</Card.Title>
                <Card.Text className={classes.text}>
                  To become India’s most trusted travel partner by offering exceptional customer service, diverse tour packages, and a commitment to responsible tourism.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default MissionVision;
