import "bootstrap/dist/css/bootstrap.css";
import { Container, Row, Col, Button } from 'react-bootstrap';
import '../styles/App.css';
import { useState } from "react";
import { DesksTable, } from "../components/Desk/Desk";
import { AddPlacement } from "../components/Placement/AddPlacement";
import SearchBar from "../components/Desk/SearchBar";
import { UpdatePlacement } from "../components/Placement/UpdatePlacement";
import { DeletePlacement } from "../components/Placement/DeletePlacement";
import { type ModalType } from "../types/ModalType";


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
/**
 * The desk page component
 * @returns The DeskPage component
 */
function DeskPage() {
  /* const [addPlacementShow, setaddPlacementShow] = useState(false);
  const [placementVersion, setPlacementVersion] = useState(0);
  const handleClose = () => setaddPlacementShow(false);
  const handleShow = () => setaddPlacementShow(true);

  const handlePlacementAdded = () => {
    setPlacementVersion(v => v + 1);
  }


  const [updatePlacementShow, setUpdatePlacementShow] = useState(false);
  const handleUpdateClose = () => setUpdatePlacementShow(false);
  const handleUpdateShow = () => setUpdatePlacementShow(true);

  const [deletePlacementShow, setDeletePlacementShow] = useState(false);
  const handleDeleteClose = () => setDeletePlacementShow(false);
  const handleDeleteShow = () => setDeletePlacementShow(true); */

  const modal = useModalManager();
  return (
    <>

      <Container fluid className="custom-border" style={{ height: 650 }}>
        <Row className="align-items-start mb-3" style={{ height: '10%' }}>
          <Col>
            <h1 className="mb-0">Desks</h1>
          </Col>
          <Col xs="auto" className="d-flex align-items-start gap-2">
            <Button onClick={() => modal.open('ADD')}>Add new placement</Button>
            <Button onClick={() => modal.open('UPDATE')}>Update placement</Button>
            <Button onClick={() => modal.open('DELETE')}>Delete placement</Button>
            <SearchBar />
          </Col>
        </Row>
        <Row style={{ height: '90%' }}>
          <Col className="custom-border2" > <DesksTable refreshKey={modal.version} /> </Col>
        </Row>
      </Container>
      <div>
        < AddPlacement show={modal.activeModal === 'ADD'} onHide={modal.close} onPlacementAdded={modal.refresh} />
        < UpdatePlacement show={modal.activeModal === 'UPDATE'} onHide={modal.close} onPlacementUpdated={modal.refresh} />
        < DeletePlacement show={modal.activeModal === 'DELETE'} onHide={modal.close} onPlacementDeleted={modal.refresh} />
      </div>
    </>
  )

}

export default DeskPage; 