import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import notFoundImg from '../img/404.jpg';
function UserNotFound() {
    return ( 
        <Container className="text-center d-flex align-items-center justify-content-center">
      <Row>
        <Col>
          <img src={notFoundImg} alt="404 Not Found" style={{ maxWidth: '50%', height: 'auto', marginBottom: '2rem' }}/>
          <h1 className="display-4">Page Not Found</h1>
          <p className="lead">Sorry, the page you are looking for does not exist.</p>
          <Link to="/">
            <Button style={{background:'#032f3c', border:'none'}}>Go Back Home</Button>
          </Link>
        </Col>
      </Row>
    </Container>
     );
}

export default UserNotFound;