import React from 'react';
import { Card, Row, Col, Container } from 'react-bootstrap';    

function PopularDestinations() {
  const places = [
    { name: 'Bali, Indonesia', img: require('../img/bali.jpg'), desc: 'A tropical paradise with beaches and rice terraces.' },
    { name: 'Paris, France', img: require('../img/paris.jpg'), desc: 'The city of love with Eiffel Tower and cafes.' },
    { name: 'Dubai, UAE', img: require('../img/dubai.jpg'), desc: 'Luxury shopping and futuristic architecture.' },
    { name: 'Tokyo, Japan', img: require('../img/tokyo.jpg'), desc: 'A perfect mix of tradition and modern technology.' },
    { name: 'Rome, Italy', img: require('../img/rome.jpg'), desc: 'Historical landmarks like the Colosseum and Vatican.' },
    { name: 'New York, USA', img: require('../img/newyork.jpg'), desc: 'The city that never sleeps, with skyscrapers and Broadway.' },
    { name: 'Santorini, Greece', img: require('../img/santorini.webp'), desc: 'Whitewashed houses and stunning sunset views.' },
    { name: 'Agra , India', img: require('../img/Taj Mahal.jpg'), desc: 'An ivory-white marble mausoleum and UNESCO World Heritage Site in Agra.' },
    { name: 'Barcelona, Spain', img: require('../img/barcelona.jpg'), desc: 'Famous for Gaudí’s architecture and beach vibes.' },
    { name: 'Sydney, Australia', img: require('../img/sydney.avif'), desc: 'Home to the iconic Opera House and Bondi Beach.' },
    { name: 'Jaipur, India', img: require('../img/jaipur.jpg'), desc: 'Known as the Pink City, famous for its royal palaces and forts like Hawa Mahal.' },
    { name: 'Kerala, India', img: require('../img/kerla.jpeg'), desc: 'Famous for its serene backwaters, lush greenery, and houseboat experiences.' },

];
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Popular Destinations</h2>
      <Row>
        {places.map((place, index) => (
          <Col key={index} md={4} sm={6} xs={12} className="mb-4">
            <Card className="destination-card" style={{height:'28rem'}}>
              <Card.Img variant="top" src={place.img} style={{height:'20rem'}}/>
              <Card.Body>
                <Card.Title>{place.name}</Card.Title>
                <Card.Text>{place.desc}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default PopularDestinations;
