import { Container, DropdownButton, DropdownItem, Row  } from 'react-bootstrap';
import { AddPlaceholder } from "../components/Placeholder/AddPlaceholder";
import { DeletePlaceholder } from "../components/Placeholder/DeletePlaceholder";
import { AddGuest } from "../components/Guest/AddGuest";
import { useContext, useState } from "react";
import PeopleTable from '../components/People/PeopleTable';
import { AuthContext } from '../App';
import { ToastProvider } from '../components/Alerts/ToastContext';
import { AlertProvider } from '../components/Alerts/AlertContext';

/**
 * The people page component
 * @returns The PeoplePage component
 */
function PeoplePage() {
  const { user } = useContext(AuthContext);
  const [addPlaceholderShow, setaddPlaceholderShow] = useState(false);
  const [deletePlaceholderShow, setDeletePlaceholderShow] = useState(false);
  const [addGuestShow, setaddGuestShow] = useState(false);
  const [pageVersion, setPageVersion] = useState(0);

  const handlePageVersion = () => {
    setPageVersion(v => v + 1);
  }

  return (
    <>
      <ToastProvider>
        <AlertProvider>
          <Container fluid className="px-1" style={{ height: '85vh' }}>
            <Row className="d-flex flex-row align-items-center mb-1 mt-1" style={{minHeight:'45px'}}>
                {user &&
                  (<div className="d-grid">
                    <DropdownButton className={"text-end"} id={"dropdown-button"} title={<i className="bi bi-pencil"></i>} variant={"itu"} >
                      <DropdownItem onClick={() => setaddPlaceholderShow(true)}> Add placeholder </DropdownItem>
                      <DropdownItem onClick={() => setDeletePlaceholderShow(true)}> Delete placeholder </DropdownItem>
                      <DropdownItem onClick={() => setaddGuestShow(true)}> Add guest</DropdownItem>
                    </DropdownButton>
                  </div>)
                }
      
            </Row>
            <Row style={{ height: '90%' }}>
              <PeopleTable refreshKey={pageVersion} />
            </Row>
          </Container>
          <div>
            < AddPlaceholder show={addPlaceholderShow} onHide={() => setaddPlaceholderShow(false)} onNewVersion={handlePageVersion} />
            < DeletePlaceholder show={deletePlaceholderShow} onHide={() => setDeletePlaceholderShow(false)} onNewVersion={handlePageVersion} refreshKey={pageVersion} />
            < AddGuest show={addGuestShow} onHide={() => setaddGuestShow(false)} onNewVersion={handlePageVersion} />
          </div>
        </AlertProvider>
      </ToastProvider>
    </>
  );
}
export default PeoplePage;