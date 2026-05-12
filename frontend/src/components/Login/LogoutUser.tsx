import { useContext } from "react";

import { AuthContext } from "../../App";

import '../../styles/Buttons.css';
import {  Nav } from "react-bootstrap";
import { Link } from "react-router";
export function LogoutUser(){
    const {setUser} = useContext(AuthContext); 
    function logout(){
        setUser(null); 
        localStorage.removeItem('token'); 
    }
    return (
    <div>
        <Nav.Link as={Link} to="/" onClick={logout} className="logoutbutton">
            <i className="bi bi-person-circle fs-3"></i> 
            <span className="nav-icon">Log out</span>
        </Nav.Link>
    </div>
    );
};