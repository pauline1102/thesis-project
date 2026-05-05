import { useContext, useState } from "react";
import { AuthContext } from "../App";
import '../styles/Floorplan.css'
import { Floorplan } from "../components/Floorplan/Floorplan";
import { AddPlacement } from "../components/Placement/AddPlacement";
import PeopleSearchBar from "../components/Desk/PeopleSearchBar";
import { UpdatePlacement } from "../components/Placement/UpdatePlacement";
import { DeletePlacement } from "../components/Placement/DeletePlacement";
import { useModalManager } from "../useModalManager";
import { Container, Row, Col, DropdownButton, DropdownItem } from 'react-bootstrap';
import { AlertProvider } from "../components/Alerts/AlertContext";
import { ToastProvider } from "../components/Alerts/ToastContext";


export function FloorplanPage() {
    const FOURTH_FLOOR_LABEL = '4th (EHK)';
    const THIRD_FLOOR_LABEL = '3rd (EHK)';

    const { user } = useContext(AuthContext);
    const modal = useModalManager();
    const [floor, setFloor] = useState<string>("4");
    const [floorLabel, setFloorLabel] = useState<string>(FOURTH_FLOOR_LABEL);
    const month = ["January", "February", "Marts", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    return (
        <>
            <ToastProvider>
                <AlertProvider>
                    <Container fluid className="px-1" style={{ height: 650, width: 1375 }}  >
                        <Row style={{marginTop:'-20px', marginBottom:'-5px'}}>
                              <span title={`Showing placements for ${month[new Date().getMonth()]}, ${new Date().getFullYear()}.\nPlayground mode. No data will be altered, when using the drag-and-drop functionality.`}>
                                    <i className="bi bi-info-circle"></i>
                                </span>
                        </Row>
                        <Row className="d-flex align-items-center justify-content-between mt-1 mb-1" >
                            <Col xs="auto" className="d-flex align-items-center gap-2">
                                <DropdownButton title={`Floor: ${floorLabel}`} variant={"itu"}>
                                    <DropdownItem active={floor === '4'} onClick={() => { setFloor('4'); setFloorLabel(FOURTH_FLOOR_LABEL); }}>{FOURTH_FLOOR_LABEL}</DropdownItem>
                                    <DropdownItem active={floor === '3'} onClick={() => { setFloor('3'); setFloorLabel(THIRD_FLOOR_LABEL); }}>{THIRD_FLOOR_LABEL}</DropdownItem>
                                </DropdownButton>
                                <PeopleSearchBar />
                              

                            </Col>
                            <Col xs="auto" className="ms-auto">
                                {user && (
                                    <div className="d-grid">
                                        <DropdownButton className={"text-end"} id={"dropdown-button"} title={"Manage placements"} variant={"itu"} >
                                            <DropdownItem onClick={() => modal.open('ADD')}> Add placement </DropdownItem>
                                            <DropdownItem onClick={() => modal.open('UPDATE')}>Update placement</DropdownItem>
                                            <DropdownItem onClick={() => modal.open('DELETE')}>Delete placement</DropdownItem>
                                        </DropdownButton>
                                    </div>)}
                                <div className="d-flex gap-2 mb-2 mr-5">
                                    <PeopleSearchBar />
                                    </div>



                            </Col>
                        </Row>

                        <Row style={{ height: '90%' }}>
                            <Col > <Floorplan floor={floor} version={modal.version} /> </Col>
                        </Row>
                    </Container>
                    <div>
                        < AddPlacement show={modal.activeModal === 'ADD'} onHide={modal.close} onNewVersion={modal.refresh} />
                        < UpdatePlacement show={modal.activeModal === 'UPDATE'} onHide={modal.close} onNewVersion={modal.refresh} />
                        < DeletePlacement show={modal.activeModal === 'DELETE'} onHide={modal.close} onNewVersion={modal.refresh} />
                    </div>
                </AlertProvider>
            </ToastProvider>
        </>

    );
}