//import { useContext } from "react";
//import { AuthContext } from "../App";
import '../styles/Floorplan.css'
import { Floorplan } from "../components/Floorplan/Floorplan";

export function FloorplanPage(){
    //const { user } = useContext(AuthContext);
        return (
            <div className='floorplanContainer'>
                <div className="floorplanPage">
                    <h1>Floorplan</h1>
                    {/* <FloorplanSvg/> */}
                    <Floorplan/>
                    {/* <img src={floorplan} style={{width: '100vw'}}/> */}
    
                </div>
            </div>
        );
}