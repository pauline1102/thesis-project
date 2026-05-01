import {
    useEffect, useState
} from "react";
import { Col, Modal, Row } from 'react-bootstrap';
import type { Person } from "@Shared/Person";
import type { Position } from '../../types/IPosition';
import '../../styles/Desk.css'

type EmployeeModalProps = {
    employeeId: string;
    onHide: () => void;
    show: boolean;
    size: "sm" | "lg" | "xl" | undefined
}
type InfoRowProps = {
    label: string;
    value: string;
}
const InfoRow = ({ label, value }: InfoRowProps) => (
    <div className="info-row">
        <div className="info-label">{label}</div>
        <div className="info-value">{value}</div>
    </div>
);
/**
 * Employee Information Modal that appears when you hover over a person in the Desk Table
 */
export function EmployeeInfoCard(props: EmployeeModalProps) {
    // url for static serving of the portraits
    // can maybe me changed, if we make an environment variable for the backend endpoints too
    const baseImageUrl = `${import.meta.env.VITE_API_URL}/portraits/`;
    const [person, setPerson] = useState<Person>();
    const [positions, setPositions] = useState<Position[]>();

    // fetches a specific person by id from the database and sets the person-state
    const getPerson = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/persons/${props.employeeId}`);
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
            const res = await fetch(`${import.meta.env.VITE_API_URL}/positions/${props.employeeId}`);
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
        if (props.employeeId) {
            getPerson();
            getPositionsForPerson();
        }
    }, [props.employeeId]);
    if (person) {
        // checks if the person has a portrait, and if yes, it fetches the portrait from the backend
        const image = (
            (person.portrait !== null) ?
                <img className="portrait" src={baseImageUrl + (person.portrait)} alt="Employee portrait" /> :
                ''
        );
        return (
            <Modal
                show={props.show}
                onHide={props.onHide}
                size={props.size || "lg"}
                centered
                className="person-modal"
            >
                <Modal.Header closeButton className="modalHeader">
                    <Modal.Title>{person.fullname}</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <Row className="mb-4 align-items-start">
                        <Col md={8}>
                            {person?.ituusername && (
                                <InfoRow label="ITU username" value={person.ituusername} />
                            )}

                            {(person.email || person.ituusername) && (
                                <InfoRow
                                    label="Email"
                                    value={
                                        person.email ||
                                        `${person.ituusername}@itu.dk`
                                    }
                                />
                            )}

                            {person.departmentid && (
                                <InfoRow
                                    label="Department"
                                    value={person.departmentid}
                                />
                            )}

                            {positions && positions?.length > 0 && (
                                <InfoRow
                                    label="Positions"
                                    value={positions.map((e) => e.position).join(", ")}
                                />
                            )}

                            {person.persontype && (
                                <InfoRow
                                    label="Type"
                                    value={person.persontype}
                                />
                            )}

                            {person.startdate && (
                                <InfoRow
                                    label="Start date"
                                    value={person.startdate}
                                />
                            )}

                            {person.enddate && (
                                <InfoRow
                                    label="End date"
                                    value={person.enddate}
                                />
                            )}
                        </Col>

                        <Col md={4} className="text-center">
                            {image}
                        </Col>
                    </Row>
                </Modal.Body>
            </Modal>
        );
    } else {
        return;
    }
}