//import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap/dist/css/bootstrap.css";
import './styles/App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PeoplePage from "./pages/PeoplePage";
import DeskPage from "./pages/DeskPage";
import NavBar from "./components/NavBar";
import NavBarITU from "./components/NavBar";

/**
 * Handles the routing between pages for the app
 * @returns The app

 */
function App() {

  return (
    <>
      <div>
        <BrowserRouter basename="/~mpthesis">
          <NavBarITU />
           <div style={{ paddingTop: "40px" }}> 
          <Routes>
            <Route path="/"/>
            <Route path="/people/" element={<PeoplePage />} />
            <Route path="/desks/" element={<DeskPage />} />
          </Routes>
          </div>
        </BrowserRouter>
      </div>
    </>

  )
};

export default App;
