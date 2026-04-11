import { useContext } from 'react';
import { LoginForm } from '../components/Login/LoginForm';
import '../styles/Home.css';
import { AuthContext } from '../App';
import { LogoutUser } from '../components/Login/LogoutUser';
export function HomePage() {
    const { user } = useContext(AuthContext);
    return (
        <div id='homepageContainer'>


            <div className="homepage">
                <h1>Welcome</h1>
                {user ? <div><p>You are logged in! Go explore!</p> <br/> <LogoutUser/> </div> : <div>
                    <p>Want to <strong>view</strong> seating plans? Navigate to Desks or People using the navigation bar at the top of the page.</p>
                    <p>Want to edit seating plans? Login using the form below.</p>
                    <LoginForm />
                </div>
                }

            </div>
        </div>
    );
}