import "bootstrap/dist/css/bootstrap.css";
import { Container, Row, Col, Button } from 'react-bootstrap';
import '../styles/App.css';
import { useState } from "react";
import { DesksTable, } from "../components/Desk/Desk";
import { AddPlacement } from "../components/Placement/AddPlacement";
import SearchBar from "../components/Desk/SearchBar";
import { UpdatePlacement } from "../components/Placement/UpdatePlacement";
import { DeletePlacement } from "../components/Placement/DeletePlacement";

/**
 * The desk page component
 * @returns The DeskPage component
 */
function DeskPage() {
  const [addPlacementShow, setaddPlacementShow] = useState(false);
  const [placementVersion, setPlacementVersion] = useState(0);
  const handleClose = () => setaddPlacementShow(false);
  const handleShow = () => setaddPlacementShow(true);

  const handlePlacementAdded = () => {
    setPlacementVersion(v => v + 1);
  }


  const [updatePlacementShow, setUpdatePlacementShow] = useState(false);
  //const [updatePlacementVersion, setUpdatePlacementVersion] = useState(0);
  const handleUpdateClose = () => setUpdatePlacementShow(false);
  const handleUpdateShow = () => setUpdatePlacementShow(true);

  /*  const handlePlacementUpdated = () => {
     setUpdatePlacementVersion(v => v + 1);
   } */

  const [deletePlacementShow, setDeletePlacementShow] = useState(false);
  const handleDeleteClose = () => setDeletePlacementShow(false);
  const handleDeleteShow = () => setDeletePlacementShow(true);
  return (
    <>

      <Container fluid className="custom-border" style={{ height: 650 }}>
        <Row className="align-items-start mb-3" style={{ height: '10%' }}>
          <Col>
            <h1 className="mb-0">Desks</h1>
          </Col>
          <Col xs="auto" className="d-flex align-items-start gap-2">
            <Button onClick={handleShow}>Add new placement</Button>
            <Button onClick={handleUpdateShow}>Update placement</Button>
            <Button onClick={handleDeleteShow}>Delete placement</Button>
            <SearchBar />
          </Col>
        </Row>
        <Row style={{ height: '90%' }}>
          <Col className="custom-border2" > <DesksTable refreshKey={placementVersion} /> </Col>
        </Row>
      </Container>
      <div>
        < AddPlacement show={addPlacementShow} onHide={handleClose} onPlacementAdded={handlePlacementAdded} />
        < UpdatePlacement show={updatePlacementShow} onHide={handleUpdateClose} onPlacementUpdated={handlePlacementAdded} />
        < DeletePlacement show={deletePlacementShow} onHide={handleDeleteClose} onPlacementDeleted={handlePlacementAdded} />
      </div>
    </>
  )

}

export default DeskPage; 