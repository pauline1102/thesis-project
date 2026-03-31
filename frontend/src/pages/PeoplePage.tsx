import PeopleTable from "../components/People/PeopleTable";
import { Container } from 'react-bootstrap';

/**
 * The people page component
 * @returns The PeoplePage component
 */
function PeoplePage() {
  return (
    <>
      <Container fluid className="custom-border" style={{ height: 650 }}>
        <PeopleTable />
      </Container>
    </>
  );
}
export default PeoplePage;