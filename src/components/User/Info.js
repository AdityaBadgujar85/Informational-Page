import React from 'react';
import { Col, Row, Container } from 'react-bootstrap';
import userData from './UserInfo';
import { useParams } from 'react-router-dom';
import classes from '../css/Info.module.css';

function Info() {
  const { id } = useParams();
  const convertID = parseInt(id) - 1;
  const user = userData[convertID];

  return (
    <div style={{ padding: '2rem 0' }}>
      <Container fluid>
        <Row className="justify-content-center align-items-center">
          <Col md={6} className={`d-flex justify-content-center align-items-center ${classes.userImg}`}>
            <img src={user.img} alt={user.name} className="img-fluid" />
          </Col>

          <Col md={6} className="d-grid justify-content-center align-items-center p-5">
            <h1>{user.name}</h1>
            <div className={classes.userInfo}>
              
              <h4>Age: {user.age}</h4>
              <h4>DOB: {user.dob}</h4>
              <h4>Email: {user.email}</h4>
              <h4>Location: {user.location}</h4>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Info;
