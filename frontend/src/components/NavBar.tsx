import { useContext } from 'react';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom'
import { AuthContext } from '../App';
import { LogoutUser } from './Login/LogoutUser';

/**
 * Horizontal navigation bar for top of the webpage
 * @returns Navigation bar for webpage
 */
function NavBar() {
  const {user} = useContext(AuthContext); 
  return (
    <>
      <Navbar id="navbar" fixed="top" expand="lg" className='bg-body-tertiary'>
        <Container>
          <Navbar.Brand as={Link} to="/" id="brand">Home</Navbar.Brand>
  
          <Nav>
            {user ? <LogoutUser/> : <Nav.Link as={Link} to="/">Login</Nav.Link>}
            <Nav.Link as={Link} to="/people/">People</Nav.Link>
            <Nav.Link as={Link} to="/desks/">Desks</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </>
  )
}

export default NavBar; 