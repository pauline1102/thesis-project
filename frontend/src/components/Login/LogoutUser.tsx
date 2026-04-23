import { useContext } from "react";

import { AuthContext } from "../../App";
import '../../styles/Home.css';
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
            <span style={{ fontSize: '0.75rem', fontWeight: 'bold'}}>Logout</span>
        </Nav.Link>
    </div>
    );
};