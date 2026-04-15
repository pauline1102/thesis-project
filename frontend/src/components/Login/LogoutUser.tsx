import { useContext } from "react";

import { FaUser } from "react-icons/fa";
import { AuthContext } from "../../App";
import '../../styles/Home.css';
import '../../styles/Buttons.css';
import { Button, Nav } from "react-bootstrap";
import { Link, NavLink } from "react-router";
export function LogoutUser(){
    const {setUser} = useContext(AuthContext); 
    function logout(){
        setUser(null); 
        localStorage.removeItem('token'); 
    }
    return (
    <div>
        <Nav.Link as={Link} to="/" onClick={logout} className="logoutbutton">
            <i className="bi bi-person-circle fs-4"></i> 
            <span style={{ fontSize: '0.5rem' }}>Logout</span>
        </Nav.Link>
    </div>
    );
};