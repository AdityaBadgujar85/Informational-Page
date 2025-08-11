import React from 'react';
import { Col, Row, Container, Nav, Navbar, NavDropdown} from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css' 
import {NavLink} from 'react-router-dom'
import classes from '../css/NavBar.module.css'
function NavBar() {
    const changethecss=({isActive})=>{
        return{
            fontWeight: isActive ? 'bold' : 'normal'
        }

    }
    return ( 
        <div>
            <Container>
                <Row>
                    <Col>
                        <Navbar className={classes.Navbar} fixed='top' expand='sm'>
                            <Container>
                                <Navbar.Brand>
                                    <h1 className='text-white'>PlanYourTrip</h1>
                                </Navbar.Brand>
                                <Navbar.Toggle aria-controls='my-nav' className='bg-white'/>
                                <Navbar.Collapse id='my-nav'>
                               <Nav className={'ms-auto d-none d-sm-flex'} style={{ gap: '4rem' }}>
                                        <NavLink className={classes.Navlink} to='/' style={changethecss}>Home</NavLink>
                                        <NavLink className={classes.Navlink} to='/about' style={changethecss}>About</NavLink>
                                        <NavDropdown title='User' className={classes.NavDrop} menuVariant='dark'>
                                            <NavDropdown.Item as={NavLink} to="/user/1">Users1</NavDropdown.Item>
                                            <NavDropdown.Item as={NavLink} to="/user/2">Users2</NavDropdown.Item>
                                            <NavDropdown.Item as={NavLink} to="/user/3">Users3</NavDropdown.Item>
                                        </NavDropdown>
                                        </Nav>
                                        <Nav className={`mx-auto flex-column align-items-center d-flex d-sm-none`} style={{ gap: '1rem' }}>
                                        <NavLink className={classes.Navlink} to='/' style={changethecss}>Home</NavLink>
                                        <NavLink className={classes.Navlink} to='/about' style={changethecss}>About</NavLink>
                                        <NavDropdown title='User' className={classes.NavDrop} menuVariant='dark'>
                                            <NavDropdown.Item as={NavLink} to="/user/1">Users1</NavDropdown.Item>
                                            <NavDropdown.Item as={NavLink} to="/user/2">Users2</NavDropdown.Item>
                                            <NavDropdown.Item as={NavLink} to="/user/3">Users3</NavDropdown.Item>
                                        </NavDropdown>
                                        </Nav>
                                </Navbar.Collapse>
                            </Container>
                        </Navbar>
                    </Col>
                </Row>
            </Container>
        </div>
     );
}

export default NavBar;