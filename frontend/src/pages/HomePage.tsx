import { useContext } from 'react';
import { LoginForm } from '../components/Login/LoginForm';
import { AuthContext } from '../App';
import { LoggedIn } from '../components/Login/LoggedIn';
export function HomePage() {
    const { user } = useContext(AuthContext);
    return (
        <div className='homepageContainer'>
            <div className="homepage">
                <h1 text-align="center">Welcome</h1>
                {user ? <LoggedIn/>: <div>
                    <p>Want to <strong>view</strong> seating plans? Navigate to Placements, People or Floor plan using the navigation bar at the top of the page.</p>
                    <p>Want to <strong>edit</strong> seating plans? Login using the form below.</p>
                    <LoginForm />
                </div>
                }

            </div>
        </div>
    );
}