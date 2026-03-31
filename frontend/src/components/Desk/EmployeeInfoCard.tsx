import type {
    ITooltipParams
} from 'ag-grid-community';
import React, {
    useEffect, useState
} from "react";
import { Card } from 'react-bootstrap';
import type { Person } from "@Shared/Person";
import type { Position } from 'src/types/IPosition';

/**
 * Employee Information Card that appears when you hover over a person in the Desk Table
 */
export const EmployeeInfoCard: React.FC<ITooltipParams> = (props: ITooltipParams) => {

    const [person, setPerson] = useState<Person>();
    const [positions, setPositions] = useState<Position[]>();

    // fetches a specific person by id from the database and sets the person-state
    const getPerson = async () => {
        try {
            const res = await fetch(`http://localhost:3000/persons/${props.value}`);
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
            const res = await fetch(`http://localhost:3000/positions/${props.value}`);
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
        return (
            <>
                <Card style={{ textAlign: "left", padding: "0" }}>
                    <Card.Header> Employee info </Card.Header>
                    <Card.Body >
                        <Card.Subtitle className="text-muted "> {person?.ituusername} </Card.Subtitle>
                        <Card.Title> {person.fullname} </Card.Title> <br />
                        <Card.Text >
                            <div> Email: <br /> {person.email || person.ituusername + "@itu.dk" || ''} </div> <br />
                            <div> Department: <br /> {person.departmentid} </div> <br />
                            <div> Positions: <br /> {positions?.map((e, index) =>
                                <span key={index}>
                                    {e.position} <br />
                                </span>)} </div> <br />
                            <div> Type: <br /> {person.persontype}</div> <br />
                            <div> Start date: <br /> {person.startdate}</div> <br />
                            <div> End date:  <br /> {person.enddate} </div>
                        </Card.Text>
                    </Card.Body>
                </Card>
            </>
        );
    } else {
        return;
    }
}