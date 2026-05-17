import { useContext } from 'react';
import { Container, Navbar, Nav, Stack } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import "../styles/NavBar.css";

import { AuthContext } from '../App';
import { LogoutUser } from '../components/Login/LogoutUser';

function NavBar() {
  const pathNames = new Map<string, string>([
    ['/placements/', 'Placements'], 
    ['/people/', 'People'],
    ['/floorplan/', 'Floor plan'],
    ['/', 'Home']]
  ); 

function NavbarTitle() {
  const location = useLocation();

  return <h2>{pathNames.get(location?.pathname) || "App"}</h2>;
}
  const { user } = useContext(AuthContext);
  return (
    <Navbar id="navbar" fixed="top" expand="md" className="custom-navbar border-bottom shadow-sm">
      <Container fluid className="px-4">
        {/* The Home Button */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center p-0 overflow-hidden">
          <div className="itu-logo-box">
            <span className="itu-logo-text">ITU</span>
          </div>
          <div className="seatit-text-box">
            SeatIT
          </div>
          
        </Navbar.Brand>
        <div id='title' className='me-auto'><NavbarTitle/></div>

        {/* The Hamburger Button (only visible on small screens) */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* This part collapses/expands */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Stack direction="horizontal" gap={4} className="w-100">
          <div className="ms-auto"></div>
            <Nav >
              <Nav.Link as={Link} to="/people/" className="d-flex flex-column align-items-center mx-2">
                <i className="bi bi-people-fill fs-3"></i>
                <span className='nav-icon'>People</span>
              </Nav.Link>
              <Nav.Link as={Link} to="/placements/" className="d-flex flex-column align-items-center mx-2">
                <i className="bi bi-building-fill fs-3"></i>
                <span className='nav-icon'>Placements</span>
              </Nav.Link>
              <Nav.Link as={Link} to="/floorplan/" className="d-flex flex-column align-items-center mx-2">
                <i className="bi bi-grid-3x3-gap-fill fs-3" ></i>
                <span className='nav-icon'>Floor plan</span>
              </Nav.Link>
               {user ?
                <LogoutUser /> :
                <Nav.Link as={Link} to="/" className="d-flex flex-column align-items-center mx-2">
                  <i className="bi bi-person-circle fs-3"></i>
                  <span className='nav-icon'>Log in</span>
                </Nav.Link>
              }
    
             
            </Nav>
          </Stack>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar; 