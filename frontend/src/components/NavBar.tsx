import { Container, Navbar, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom'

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
            <Nav.Link as={Link} to="/people/">People</Nav.Link>
            <Nav.Link as={Link} to="/desks/">Desks</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </>
  )
}

export default NavBar; 