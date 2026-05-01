import type {
    ITooltipParams
} from 'ag-grid-community';
import {
    useEffect, useState
} from "react";
import { Card } from 'react-bootstrap';
import type { Person } from "@Shared/Person";
import type { Position } from '../../types/IPosition';
import '../../styles/Desk.css'
import "../../styles/Card.css";

/**
 * Employee Information Card that appears when you hover over a person in the Desk Table
 */
export function EmployeeInfoCard(props: ITooltipParams) {
    // url for static serving of the portraits
    // can maybe me changed, if we make an environment variable for the backend endpoints too
    const baseImageUrl = `${import.meta.env.VITE_API_URL}/portraits/`;
    const [person, setPerson] = useState<Person>();
    const [positions, setPositions] = useState<Position[]>();

    // fetches a specific person by id from the database and sets the person-state
    const getPerson = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/persons/${props.value}`);
            if (!res.ok) {
                throw new Error('Failed to load placements from backend');
            }
            const person = await res.json();
            setPerson(person);
        } catch (err: any) {
            console.log("Error");
        }
    };

    // fetches a person's positions (Professor, etc) and sets positions state
    const getPositionsForPerson = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/positions/${props.value}`);
            if (!res.ok) {
                throw new Error('Failed to load placements from backend');
            }
            const positions = await res.json();
            setPositions(positions);
        } catch (err: any) {
            console.log("Error");
        }
    };

    useEffect(() => {
        if (props.value) {
            getPerson();
            getPositionsForPerson();
        }
    }, [props.value]);
    if (person) {
        // checks if the person has a portrait, and if yes, it fetches the portrait from the backend
        const image = (
            (person.portrait !== null) ?
                <Card.Img className="portrait" src={baseImageUrl + (person.portrait)} alt="Employee portrait" /> :
                ''
        );
        return (
            <>
                <Card style={{ textAlign: "left", padding: "0" }}>
                    <Card.Header> Employee info </Card.Header>
                    <Card.Body >
                        <Card.Subtitle className="text-muted "> {person?.ituusername} </Card.Subtitle>
                        <Card.Title> {person.fullname} </Card.Title> <br />
                        {image}
                        <Card.Text >
                            Email: <br /> {person.email || person.ituusername + "@itu.dk" || ''}
                        </Card.Text>
                        <Card.Text >
                            Department: <br /> {person.departmentid}
                        </Card.Text>
                        <Card.Text >
                            Positions: <br /> {positions?.map((e, index) =>
                                <span key={index}>
                                    {e.position}
                                </span>)}
                        </Card.Text>
                        <Card.Text >
                            Type: <br /> {person.persontype}
                        </Card.Text>
                        <Card.Text >
                            Start date: <br /> {person.startdate}
                        </Card.Text>
                        <Card.Text >
                            End date:  <br /> {person.enddate}
                        </Card.Text>
                    </Card.Body>
                </Card>
            </>
        );
    } else {
        return;
    }
}