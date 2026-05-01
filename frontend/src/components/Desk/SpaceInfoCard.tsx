import type {
    ITooltipParams
} from 'ag-grid-community';
import {
    useEffect, useState
} from "react";
import { Card } from 'react-bootstrap';
import '../../styles/Desk.css'
import type { Space } from '@Shared/Space';

/**
 * Employee Information Card that appears when you hover over a person in the Desk Table
 */
export function SpaceInfoCard(props: ITooltipParams) {
    const [spaces, setSpaces] = useState<Space[]>([]);
    const [space, setSpace] = useState<Space>();

    // fetches a specific person by id from the database and sets the person-state
    async function getSpaces (){
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/spaces/`);
            if (!res.ok) {
                throw new Error('Failed to load placements from backend');
            }
            const spaces = await res.json();
            setSpaces(spaces);
        } catch (err: any) {
            console.log("Error");
        }
    };

    useEffect(() => {
        console.log(props.value);
        getSpaces(); 
    }, []);

    useEffect(() => {
       const space = spaces.find(s => s.id === props.value);
       console.log(space); 
       
       setSpace(space); 
    })
    if (space) {
       
        return (
            <>
                <Card style={{ textAlign: "left", padding: "0", width: '200px'}}>
                    <Card.Header> Space info </Card.Header>
                    <Card.Body >
                        <Card.Title> {space.id} </Card.Title> 
                        <Card.Text >
                           Building: {space.building}
                        </Card.Text>
                        <Card.Text >
                            Floor: {space.floor}
                        </Card.Text>
                         <Card.Text >
                            Area: {space.area} m<sup>2</sup>
                        </Card.Text>
                        <Card.Text >
                           Type: {space.spacetype === 'openArea' ? 'Open area' : 'Office'}
                        </Card.Text>
                        <Card.Text style={{textWrap: 'true'}}>
                            Department: <br /> {space.department}
                        </Card.Text>
                        <Card.Text >
                            Comment: <br /> {space.comment ?? 'No comments'}
                        </Card.Text>
                        
                    </Card.Body>
                </Card>
            </>
        );
    } else {
        return;
    }
}