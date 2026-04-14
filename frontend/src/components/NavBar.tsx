import { Container, Navbar, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import "../styles/NavBar.css";


function NavBarITU() {
  return (
    <Navbar id="navbar" fixed="top" expand="sm" className="custom-navbar border-bottom shadow-sm">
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

        {/* The Hamburger Button (only visible on small screens) */}
        <Navbar.Toggle aria-controls="basic-navbar-nav"/>

        {/* This part collapses/expands */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto"> {/* ms-auto pushes links to the right */}
            <Nav.Link as={Link} to="/people/" className="d-flex flex-column align-items-center mx-2">
              <i className="bi bi-people-fill fs-4"></i> 
              <span style={{ fontSize: '0.5rem' }}>People</span>
            </Nav.Link>
            <Nav.Link as={Link} to="/desks/" className="d-flex flex-column align-items-center mx-2">
              <i className="bi bi-building-fill fs-4"></i> 
              <span style={{ fontSize: '0.5rem' }}>Desks</span>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}


/**
 * Horizontal navigation bar for top of the webpage
 * @returns Navigation bar for webpage
 */
function NavBar() {
  return (
    <>
      <Navbar id="navbar" fixed="top" expand="lg" className='bg-body-tertiary'>
        <Container>
          <Navbar.Brand as={Link} to="/" id="brand">Home</Navbar.Brand>
          <Nav>
            <Nav.Link as={Link} to="/people/">
              <i className="bi bi-people me-2"></i> People
            </Nav.Link>
            <Nav.Link as={Link} to="/desks/">
              <i className="bi bi-display me-2"></i> Desks
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </>
  )
}

export default NavBarITU; 