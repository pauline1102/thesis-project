import { LogoutUser } from "./LogoutUser";
import '../../styles/Home.css';


export function LoggedIn(){
    return (    
        <div id='loggedIn'>
            <p>You are logged in! Go explore!</p> 
            <br/> 
            <LogoutUser/> 
        </div> 
    );
}