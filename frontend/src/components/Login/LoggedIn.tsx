import { LogoutUser } from "./LogoutUser";



export function LoggedIn(){
    return (    
        <div id='loggedIn'>
            <p>You are logged in! Go explore!</p> 
            <br/> 
            <LogoutUser/> 
        </div> 
    );
}