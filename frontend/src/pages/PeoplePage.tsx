import { Button, Col, Container, Row } from 'react-bootstrap';

import { AddPlaceholder } from "../components/Placeholder/AddPlaceholder";
import { DeletePlaceholder } from "../components/Placeholder/DeletePlaceholder";
import { AddGuest } from "../components/Guest/AddGuest";
import { useState } from "react";
import PeopleTable from '../components/People/PeopleTable';

/**
 * The people page component
 * @returns The PeoplePage component
 */
function PeoplePage() {
  const [addPlaceholderShow, setaddPlaceholderShow] = useState(false);
  const [deletePlaceholderShow, setDeletePlaceholderShow] = useState(false);
  const [addGuestShow, setaddGuestShow] = useState(false);
  const [pageVersion, setPageVersion] = useState(0);

  const handlePageVersion = () => {
    setPageVersion(v => v + 1);
  }

  return (
    <>
      <Container fluid style={{ height: 650 }}>
        <Row className="align-items-start mb-3" style={{ height: '10%' }}>
          <Col>
            <h1 className="mb-0">People</h1>
          </Col>
          <Col xs="auto" className="d-flex align-items-start gap-2">
            <Button onClick={() => setaddPlaceholderShow(true)}> Add placeholder </Button>
            <Button onClick={() => setDeletePlaceholderShow(true)}> Delete placeholder </Button>
            <Button onClick={() => setaddGuestShow(true)}> Add new guest</Button>
          </Col>
        </Row>
        <Row style={{ height: '90%' }}>
          <PeopleTable refreshKey={pageVersion} />
        </Row>
      </Container>
      <div>
        < AddPlaceholder show={addPlaceholderShow} onHide={() => setaddPlaceholderShow(false)} onPlaceholderAdded={handlePageVersion} />
        < DeletePlaceholder show={deletePlaceholderShow} onHide={()=> setDeletePlaceholderShow(false)} onPlaceholderDeleted={handlePageVersion} refreshKey={pageVersion} />
        < AddGuest show={addGuestShow} onHide={() => setaddGuestShow(false)} onPlacementAdded={handlePageVersion} />
      </div>
    </>
  );
}
export default PeoplePage;