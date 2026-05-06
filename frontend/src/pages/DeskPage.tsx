import "bootstrap/dist/css/bootstrap.css";
import { Container, Row, Col, Button, DropdownButton, DropdownItem, ButtonGroup } from 'react-bootstrap';
import '../styles/App.css';
import '../styles/Buttons.css';
import '../styles/index.css';
import { useCallback, useContext, useRef, useState } from "react";
import { DesksTable, } from "../components/Desk/DeskTable";
import { AddPlacement } from "../components/Placement/AddPlacement";
import { UpdatePlacement } from "../components/Placement/UpdatePlacement";
import { DeletePlacement } from "../components/Placement/DeletePlacement";
import { MonthRangeInput } from "../components/Desk/MonthRangeInput";
import { AuthContext } from "../App";
import { useModalManager } from "../useModalManager";
import { GenerateMovingplan } from "../components/Movingplan/GenerateMovingplan";
import { AlertProvider } from "../components/Alerts/AlertContext";
import { ToastProvider } from "../components/Alerts/ToastContext";
import SearchBar from "../components/Desk/SearchBar";
import type { AgGridReact } from "ag-grid-react";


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
  const gridRef = useRef<AgGridReact>(null);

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

  const onFilterTextBoxChanged = useCallback(
          (e: React.ChangeEvent<HTMLInputElement>) => {
              gridRef.current?.api.setGridOption(
                  "quickFilterText",
                  e.target.value
              );
          },
          []
      );
  return (
    <>
      <ToastProvider>
        <AlertProvider>
          <Container fluid className="px-1" style={{ height: '85vh'}} >
            <Row className="d-flex align-items-center flex-nowrap mt-2 mb-1" style={{minHeight:'45px'}}>
              <Col className="d-flex align-items-center">

                <ButtonGroup>
                  <Button
                    className="btn-sm" variant="itu" ref={target} onClick={() => setShowRangeInput(!showRangeInput)}
                    data-bs-toggle="tooltip" data-bs-placement="bottom" title="Choose months for table">
                    <i className="bi bi-calendar-range" />
                  </Button>

                  <Button
                    className="btn-sm" onClick={clearDynamicView} variant="outline-itu"
                    data-bs-toggle="tooltip" data-bs-placement="bottom" title="Show default table view">
                    Default
                  </Button>

                </ButtonGroup>
                <SearchBar inputHandler={onFilterTextBoxChanged} id={"filter-text-box"}/>
              </Col>
              <Col className="d-flex align-items-center gap-2 justify-content-end">
                <Button
                  className="btn" variant="itu" ref={movingplanTarget} onClick={() => setShowMPInput(true)}
                  data-bs-toggle="tooltip" data-bs-placement="bottom" title="Generate moving plan">
                  <i className="bi bi-truck"></i>
                </Button>
                {user && (
                  <DropdownButton className={"text-end"} id={"manage-button"} title={<i className="bi bi-pencil"></i>} variant={"itu"} >
                    <DropdownItem onClick={() => modal.open('ADD')}> Add placement </DropdownItem>
                    <DropdownItem onClick={() => modal.open('UPDATE')}>Update placement</DropdownItem>
                    <DropdownItem onClick={() => modal.open('DELETE')}>Delete placement</DropdownItem>
                  </DropdownButton>
                )}
              </Col>
            </Row>
            <Row style={{ height: '90%' }}>
              <DesksTable refreshKey={modal.version} viewMonths={months} gridRef={gridRef} />
            </Row>
          </Container >
          <div>
            < AddPlacement show={modal.activeModal === 'ADD'} onHide={modal.close} onNewVersion={modal.refresh} />
            < UpdatePlacement show={modal.activeModal === 'UPDATE'} onHide={modal.close} onNewVersion={modal.refresh} />
            < DeletePlacement show={modal.activeModal === 'DELETE'} onHide={modal.close} onNewVersion={modal.refresh} />
            < MonthRangeInput show={showRangeInput} target={target} handleNewDate={updateRange} handleClose={() => setShowRangeInput(!showRangeInput)} startDate={startDate} endDate={endDate} />
            < GenerateMovingplan show={showMPInput} target={movingplanTarget} handleClose={() => setShowMPInput(false)} />
          </div>

        </AlertProvider>
      </ToastProvider>
    </>
  )

}

export default DeskPage; 