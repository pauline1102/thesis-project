import "bootstrap/dist/css/bootstrap.css";
import { Container, Row, Col, Button, DropdownButton, DropdownItem, ButtonGroup, Stack } from 'react-bootstrap';
import '../styles/App.css';
import '../styles/Buttons.css';
import '../styles/index.css';
import { useContext, useRef, useState } from "react";
import { DesksTable, } from "../components/Desk/DeskTable";
import { AddPlacement } from "../components/Placement/AddPlacement";
import SearchBar from "../components/Desk/SearchBar";
import { UpdatePlacement } from "../components/Placement/UpdatePlacement";
import { DeletePlacement } from "../components/Placement/DeletePlacement";
import { type ModalType } from "../types/ModalType";
import { MonthRangeInput } from "../components/Desk/MonthRangeInput";
import { AuthContext } from "../App";
import { GenerateMovingplan } from "../components/Movingplan/GenerateMovingplan";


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
 * Adds months to the current date
 * @param date "Today's date"
 * @param months Number of months to add to the current one
 * @returns A new date based on the number of months added to today's date
 */
function addMonthsToDate(date: Date, months: number) {
  let new_date = new Date(date);
  new_date.setMonth(new_date.getMonth() + months);
  return new_date;
}
/**
 * Produces a list of dates to view in the Desk table
 * @param date Today's date
 * @param back THe number of months to go back
 * @param forward The number of months to look forward
 * @returns A list of dates one month apart
 */
function getMonthRange(date: Date, back: number, forward: number): Date[] {
  const months: Date[] = [];
  for (let i = -back; i <= forward; i++) {
    months.push(addMonthsToDate(date, i));
  }
  return months;
}

function subtractMonthsToDate(date: Date, months: number) {
  let new_date = new Date(date);
  new_date.setMonth(new_date.getMonth() - months);
  return new_date;
}


/**
 * The desk page component
 * @returns The DeskPage component
 */
function DeskPage() {
  const { user } = useContext(AuthContext);
  const modal = useModalManager();

  const [currentDate] = useState(new Date(new Date().setDate(1)));
  const [backCount] = useState(2);
  const [forwardCount] = useState(5);
  const [showRangeInput, setShowRangeInput] = useState(false);
  const target = useRef(null);

  const [months, setMonths] = useState<Date[]>(currentDateRange());

  const [showMPInput, setShowMPInput] = useState(false);
  const movingplanTarget = useRef(null);

  const from = subtractMonthsToDate(currentDate, backCount);
  const to = addMonthsToDate(currentDate, forwardCount);

  const [startDate, setStartDate] = useState<Date>(new Date(from));
  const [endDate, setEndDate] = useState<Date>(new Date(to));

  function createNewMonths(newStart: Date, newEnd: Date) {
    const newMonths: Date[] = [];
    let current = new Date(newStart);
    current.setDate(1);
    while (current <= newEnd) {
      newMonths.push(new Date(current));
      current.setMonth(current.getMonth() + 1)
    }
    setMonths(newMonths);
  }

  function updateRange(newStartDate: Date, newEndDate: Date) {
    setStartDate(newStartDate);
    setEndDate(newEndDate);
    createNewMonths(newStartDate, newEndDate);
  }

  function currentDateRange(): Date[] {
    return getMonthRange(currentDate, backCount, forwardCount);
  }

  function clearDynamicView() {
    setMonths(currentDateRange());
  }
  return (
    <>
      <Container fluid className="px-1" style={{ height: 650 }} >
        <Row className="align-items-center mb-1 mt-1" >
          <Col>
            <h1>Desks</h1>
          </Col>
          <Col xs="auto" className="d-flex align-items-start gap-2">
            <Stack gap={2}>
              {user ?
                <div className="d-grid">
                  <DropdownButton className={"text-end"} id={"dropdown-button"} title={"Manage placements"} variant={"itu"} >
                    <DropdownItem onClick={() => modal.open('ADD')}> Add placement </DropdownItem>
                    <DropdownItem onClick={() => modal.open('UPDATE')}>Update placement</DropdownItem>
                    <DropdownItem onClick={() => modal.open('DELETE')}>Delete placement</DropdownItem>
                  </DropdownButton>
                </div> : null}
              <div className="d-flex gap-3 mb-2">
                <Button className="btn-sm" variant="itu" size="sm" ref={movingplanTarget} onClick={() => setShowMPInput(true)}> Generate moving plan</Button>
                <SearchBar />
                <ButtonGroup className="mb-2" size="sm">
                  <Button className="btn-sm" variant="itu" ref={target} onClick={() => setShowRangeInput(!showRangeInput)}> <i className="bi bi-calendar-range"></i> </Button>
                  <Button className="btn-sm" onClick={clearDynamicView} variant="outline-itu">Default</Button>
                </ButtonGroup>
              </div>
            </Stack>
          </Col>
        </Row>
        <Row style={{ height: '90%' }}>
          <Col > <DesksTable refreshKey={modal.version} viewMonths={months} /> </Col>
        </Row>
      </Container>
      <div>
        < AddPlacement show={modal.activeModal === 'ADD'} onHide={modal.close} onNewVersion={modal.refresh} />
        < UpdatePlacement show={modal.activeModal === 'UPDATE'} onHide={modal.close} onNewVersion={modal.refresh} />
        < DeletePlacement show={modal.activeModal === 'DELETE'} onHide={modal.close} onNewVersion={modal.refresh} />
        < MonthRangeInput show={showRangeInput} target={target} handleNewDate={updateRange} handleClose={() => setShowRangeInput(!showRangeInput)} startDate={startDate} endDate={endDate} />
        < GenerateMovingplan show={showMPInput} target={movingplanTarget} handleClose={() => setShowMPInput(false)}/>
      </div>
    </>
  )

}

export default DeskPage; 