//import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap/dist/css/bootstrap.css";
import './styles/App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PeoplePage from "./pages/PeoplePage";
import DeskPage from "./pages/DeskPage";
import NavBar from "./components/NavBar";
import { HomePage } from "./pages/HomePage";
import { createContext, useState } from "react";
import type { AuthContextType } from "./types/AuthContextType";
import type { User } from "@Shared/User";


export const AuthContext = createContext<AuthContextType>({
  user: null, 
  setUser: () => {}
});

/**
 * Handles the routing between pages for the app
 * @returns The app

 */
function App() {
  const [user, setUser] = useState<User | null>(null); 

  return (
    <AuthContext.Provider value = {{user, setUser}}>
      <div>
        <BrowserRouter basename="/~mpthesis/">
          <NavBar />
           <div style={{ paddingTop: "40px" }}> 
          <Routes>
            <Route path="/" element={<HomePage/>}/>
            <Route path="/people/" element={<PeoplePage />} />
            <Route path="/desks/" element={<DeskPage />} />
          </Routes>
          </div>
        </BrowserRouter>
      </div>
    </AuthContext.Provider>
  )
};

export default App;
