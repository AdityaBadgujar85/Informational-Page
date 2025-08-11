import React from 'react';
import { Col, Row, Container, Carousel } from 'react-bootstrap';
import classes from '../css/Carousel.module.css';

function CarouselImg() {
    return (
        <div>
            <Container fluid>
                <Row>
                    <Col>
                        <Carousel>
                            <Carousel.Item interval={2000}>
                                <img src={require('../img/happy-tourists.jpg')} alt="Happy Tourists" className={classes.carouselImg} />
                                <Carousel.Caption>
                                    <h3>Happy Tourists Enjoying a Trip</h3>
                                    <p>People taking selfies, enjoying street food, riding camels, hiking, or dancing at a festival.</p>
                                </Carousel.Caption>
                            </Carousel.Item>

                            <Carousel.Item interval={2000}>
                                <img src={require('../img/plane.jpg')} alt="Airplane in Sky" className={classes.carouselImg} />
                                <Carousel.Caption>
                                    <h3>Airplane Taking Off</h3>
                                    <p>Evokes the excitement of a journey beginning.</p>
                                </Carousel.Caption>
                            </Carousel.Item>

                            <Carousel.Item interval={2000}>
                                <img src={require('../img/roadtrip.jpg')} alt="Mountain Road Trip" className={classes.carouselImg} />
                                <Carousel.Caption>
                                    <h3>Mountain Road Adventure</h3>
                                    <p>Symbol of freedom and thrill in every road trip.</p>
                                </Carousel.Caption>
                            </Carousel.Item>

                            <Carousel.Item interval={2000}>
                                <img src={require('../img/beach-sunset.jpg')} alt="Beach Sunset" className={classes.carouselImg} />
                                <Carousel.Caption>
                                    <h3>Relaxing Beach Sunset</h3>
                                    <p>Peaceful moments under a warm, colorful sky.</p>
                                </Carousel.Caption>
                            </Carousel.Item>

                            <Carousel.Item interval={2000}>
                                <img src={require('../img/balloon.jpg')} alt="Hot Air Balloon Ride" className={classes.carouselImg} />
                                <Carousel.Caption>
                                    <h3>Dreamy Hot Air Balloon Ride</h3>
                                    <p>A breathtaking sky view and serene vibe above the world.</p>
                                </Carousel.Caption>
                            </Carousel.Item>

                            <Carousel.Item interval={2000}>
                                <img src={require('../img/Tourist.jpg')} alt="Tourist in Nature" className={classes.carouselImg} />
                                <Carousel.Caption>
                                    <h3>Experiencing Nature</h3>
                                    <p>Rainforest, cliffs, waterfalls, and rare wildlife experiences.</p>
                                </Carousel.Caption>
                            </Carousel.Item>
                        </Carousel>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default CarouselImg;
