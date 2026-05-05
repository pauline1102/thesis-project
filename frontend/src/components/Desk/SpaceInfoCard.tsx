
import {
    useEffect, useState
} from "react";
import { Col, Modal, Row } from 'react-bootstrap';
import '../../styles/Desk.css'
import type { Space } from '@Shared/Space';
import type { InfoModalProps } from '../../types/InfoModalProps';
import { InfoRow } from './InfoRow';

/**
 * Employee Information Card that appears when you hover over a person in the Desk Table
 */
export function SpaceInfoCard(props: InfoModalProps) {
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
        console.log(props.id);
        getSpaces(); 
    }, []);

    useEffect(() => {
       const space = spaces.find(s => s.id === props.id);
       console.log(space); 
       
       setSpace(space); 
    })
    if (space) {
       
        return (
            <Modal
                show={props.show}
                onHide={props.onHide}
                size={props.size || "lg"}
                centered
                className="info-modal"
            >
                <Modal.Header closeButton className="modalHeader">
                    <Modal.Title>{space.id}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Row className="mb-4 align-items-start">
                        <Col md={8}>
                            {space.building && (
                                <InfoRow label="Building" value={space.building} />
                            )}

                            {space.floor && (
                                <InfoRow
                                    label="Floor"
                                    value={space.floor.toString()}
                                />
                            )}

                            {space.area && (
                                <InfoRow
                                    label="Area"
                                    value={space.area + " m²"}
                                />
                            )}

                            {space.spacetype && (
                                <InfoRow
                                    label="Type"
                                    value={space.spacetype === 'openArea' ? 'Open area' : 'Office'}
                                />
                            )}

                            {space.department && (
                                <InfoRow
                                    label="Department"
                                    value={space.department}
                                />
                            )}

                            {space.comment && (
                                <InfoRow
                                    label="Comment(s)"
                                    value={space.comment}
                                />
                            )}
                        </Col>
                    </Row>
                </Modal.Body>
            </Modal>
               /*  <Card style={{ textAlign: "left", padding: "0", width: '200px'}}>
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
            </> */
        );
    } else {
        return;
    }
}