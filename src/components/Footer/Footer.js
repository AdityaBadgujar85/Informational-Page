import React from 'react';
import { Col,Row,Container } from 'react-bootstrap';
function Footer() {
    return ( 
        <div>
            <footer>
                <Container fluid style={{background:"#032f3c", padding:'2rem', color:'white', position:'fixed', bottom:'0'}}>
                    <Row>
                        <Col>
                        <h6>© 2025 PlanYourTrip, Inc</h6>
                        </Col>
                    </Row>
                </Container>
            </footer>
        </div>
     );
}

export default Footer;