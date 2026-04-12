import { useContext } from "react";
import { FaUser } from "react-icons/fa";
import { AuthContext } from "../../App";
import '../../styles/Home.css';
export function LogoutUser(){
    const {setUser} = useContext(AuthContext); 
    function logout(){
        setUser(null); 
        localStorage.removeItem('token'); 
    }
    return (
    <div>
        <button onClick={logout} className="logoutbutton">
            <FaUser/>
            Logout
        </button>
        
    </div>
    );
};