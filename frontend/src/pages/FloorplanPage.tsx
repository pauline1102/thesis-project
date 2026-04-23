import { useContext, useState } from "react";
import { AuthContext } from "../App";
import '../styles/Floorplan.css'
import { Floorplan } from "../components/Floorplan/Floorplan";
import { AddPlacement } from "../components/Placement/AddPlacement";
import SearchBar from "../components/Desk/SearchBar";
import { UpdatePlacement } from "../components/Placement/UpdatePlacement";
import { DeletePlacement } from "../components/Placement/DeletePlacement";
import { type ModalType } from "../types/ModalType";
import { Container, Row, Col, DropdownButton, DropdownItem, Stack } from 'react-bootstrap';


const useModalManager = () => {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [version, setVersion] = useState(0);

  return {
    activeModal,
    open: (type: ModalType) => setActiveModal(type),
    close: () => setActiveModal(null),
    refresh: () => {
      setVersion(v => v + 1);
      setActiveModal(null);
    },
    version
  };
};

export function FloorplanPage() {
    const { user } = useContext(AuthContext);
    const modal = useModalManager();

    return (
        <>
            <Container fluid className="px-1" style={{ height: 650 }} >
                <Row className="align-items-center mb-1 mt-1" >
                    <Col>
                        <h1>Floorplan</h1>
                    </Col>
                    <Col xs="auto" className="d-flex align-items-start gap-2">
                            <DropdownButton title={"Choose floor"} variant={"itu"}>
                                <DropdownItem>4th floor EHK</DropdownItem>
                            </DropdownButton>
                            {user ?
                                <div className="d-grid">
                                    <DropdownButton className={"text-end"} id={"dropdown-button"} title={"Manage placements"} variant={"itu"} >
                                        <DropdownItem onClick={() => modal.open('ADD')}> Add placement </DropdownItem>
                                        <DropdownItem onClick={() => modal.open('UPDATE')}>Update placement</DropdownItem>
                                        <DropdownItem onClick={() => modal.open('DELETE')}>Delete placement</DropdownItem>
                                    </DropdownButton>
                                </div> : null}
                            <div className="d-flex gap-2 mb-2 mr-5">
                                <SearchBar />
            
                            </div>
               
                    </Col>
                </Row>
                <Row style={{ height: '90%' }}>
                    <Col > <Floorplan floor='4T'/> </Col>
                </Row>
            </Container>
            <div>
                < AddPlacement show={modal.activeModal === 'ADD'} onHide={modal.close} onNewVersion={modal.refresh} />
                < UpdatePlacement show={modal.activeModal === 'UPDATE'} onHide={modal.close} onNewVersion={modal.refresh} />
                < DeletePlacement show={modal.activeModal === 'DELETE'} onHide={modal.close} onNewVersion={modal.refresh} />
            </div>
        </>

    );
}