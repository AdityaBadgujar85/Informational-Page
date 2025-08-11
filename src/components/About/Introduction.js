import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import classes from '../css/Introduction.module.css';
import introImg from '../img/about-intro.jpg';

function Introduction() {
  return (
    <section className={classes.introSection}>
      <Container className="py-5">
        <Row className="align-items-center">
          <Col md={6}>
            <img
              src={introImg}
              alt="About Us"
              className={classes.introImg}
            />
          </Col>
          <Col md={6}>
            <div className={classes.textContent}>
              <h2 className={classes.heading}>Who We Are</h2>
              <p className={classes.description}>
                <strong>PlanYourTrip</strong> was born out of a deep passion for discovering new places, cultures, and unforgettable stories.
                What began as a small dream has grown into a thriving community of explorers and travel lovers, dedicated to making every journey meaningful.
                Our mission is simple: to inspire, guide, and empower you to explore the world like never before—one adventure at a time.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Introduction;
