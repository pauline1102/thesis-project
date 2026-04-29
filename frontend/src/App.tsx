//import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap/dist/css/bootstrap.css";
import './styles/App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PeoplePage from "./pages/PeoplePage";
import DeskPage from "./pages/DeskPage";
import NavBar from "./components/NavBar";
import { HomePage } from "./pages/HomePage";
import { createContext, useEffect, useState } from "react";
import type { AuthContextType } from "./types/AuthContextType";
import { jwtDecode } from "jwt-decode";
import type { UserPayload } from "@Shared/UserPayload";
import type { Token } from "@Shared/Token";
import { Loading } from "./components/Login/Loading";
import { FloorplanPage } from "./pages/FloorplanPage";
import './styles/HomePage.css';


export const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => { }
});

/**
 * Handles the routing between pages for the app
 * @returns The app

 */
function App() {
  const [user, setUser] = useState<UserPayload | null>(null);
  const [loading, setLoading] = useState(true); // Added a loading state!

  function logout(){
        setUser(null); 
        localStorage.removeItem('token'); 
    };
  useEffect(() => {
    const initializeAuth = () => {
      const token = localStorage.getItem('token');
      
      if (token) {
        try {
          const decoded: Token = jwtDecode(token);
          if (decoded.exp * 1000 < Date.now()) logout();
          setUser(decoded); 
        } catch (error) {
          console.error("Invalid token found", error);
          localStorage.removeItem('token');
        }
      }
      
      setLoading(false); 
    };

    initializeAuth();
  }, []); 

  // Don't render the app until we know if the user is logged in or not
  if (loading) return <Loading/>;

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      <div>
        <BrowserRouter basename="/~mpthesis/">
          <NavBar />
          <div style={{ paddingTop: "40px" }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/people/" element={<PeoplePage />} />
              <Route path="/desks/" element={<DeskPage />} />
              <Route path="/floorplan/" element={<FloorplanPage/>}/>
            </Routes>
          </div>
        </BrowserRouter>
      </div>
    </AuthContext.Provider>
  )
};

export default App;
