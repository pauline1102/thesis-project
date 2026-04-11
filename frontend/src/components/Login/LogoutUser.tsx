import { useContext } from "react";
import { FaUser } from "react-icons/fa";
import { AuthContext } from "../../App";
export function LogoutUser(){
    const {setUser} = useContext(AuthContext); 
    function logout(){
        setUser(null); 
    }
    return (
    <div>
        <button onClick={logout}>
            <FaUser/>
            Logout
        </button>
        
    </div>
    );
};