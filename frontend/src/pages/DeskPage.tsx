import "bootstrap/dist/css/bootstrap.css";
import { Container, Row, Col, Button } from 'react-bootstrap';
import '../styles/App.css';
import { useRef, useState } from "react";
import { DesksTable, } from "../components/Desk/Desk";
import { AddPlacement } from "../components/Placement/AddPlacement";
import SearchBar from "../components/Desk/SearchBar";
import { UpdatePlacement } from "../components/Placement/UpdatePlacement";
import { MonthRangeInput } from "../components/Desk/MonthRangeInput";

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
  const [addPlacementShow, setaddPlacementShow] = useState(false);
  const [placementVersion, setPlacementVersion] = useState(0);
  const handleClose = () => setaddPlacementShow(false);
  const handleShow = () => setaddPlacementShow(true);
  const [currentDate] = useState(new Date(new Date().setDate(1)));
  const [backCount, setBackCount] = useState(2);
  const [forwardCount, setForwardCount] = useState(5);
  const [months, setMonths] = useState<Date[]>(currentDateRange());

  const from = subtractMonthsToDate(currentDate, backCount).toISOString().slice(0, 10);
    
  const to = addMonthsToDate(currentDate, forwardCount).toISOString().slice(0, 10);

  const [startDate, setStartDate] = useState<Date>(new Date(from)); 
  const [endDate, setEndDate] = useState<Date>(new Date(to)); 
  const [showRangeInput, setShowRangeInput] = useState(false);
  const target = useRef(null);

  const handlePlacementAdded = () => {
    setPlacementVersion(v => v + 1);
  }

  const [updatePlacementShow, setUpdatePlacementShow] = useState(false);
  //const [updatePlacementVersion, setUpdatePlacementVersion] = useState(0);
  const handleUpdateClose = () => setUpdatePlacementShow(false);
  const handleUpdateShow = () => setUpdatePlacementShow(true);
 /* const createNewMonths = useMemo(() => {
    const newMonths: Date[] = []; 
    let current = new Date(startDate); 
    current.setDate(1);
    while (current <= endDate) {
     // console.log("first time", current)
      newMonths.push(new Date(current));
      current.setMonth(current.getMonth()+1)
     // console.log("second time", current)
    }
    return months; 
  }, [startDate, endDate]); 

 */
  function createNewMonths(newStart: Date, newEnd: Date) {
    const newMonths: Date[] = []; 
    let current = new Date(newStart); 
    current.setDate(1);
    while (current <= newEnd) {
     // console.log("first time", current)
      newMonths.push(new Date(current));
      current.setMonth(current.getMonth()+1)
     // console.log("second time", current)
    }
    setMonths(newMonths);
  }

  function updateRange(newStartDate: Date, newEndDate: Date){
    console.log("newStartDate", newStartDate, " newEndDate ", newEndDate);
    console.log("first time months", months);
    setStartDate(newStartDate); 
    setEndDate(newEndDate);
    createNewMonths(newStartDate, newEndDate);
    console.log("second time months", months);
  } 

  function currentDateRange(): Date[]{
    return getMonthRange(currentDate, backCount, forwardCount);
  }
  
  function clearDynamicView(){
    setMonths(currentDateRange());
  }


  /*  const handlePlacementUpdated = () => {
     setUpdatePlacementVersion(v => v + 1);
   } */
  return (
    <>

      <Container fluid className="custom-border" style={{ height: 650 }}>
        <Row className="align-items-start mb-1" style={{ height: '10%' }}>
          <Col>
            <h1 className="mb-0">Desks</h1>
          </Col>
          <Col xs="auto" className="d-flex align-items-start gap-2">
            <Button onClick={handleShow}>Add new placement</Button>
            <Button onClick={handleUpdateShow}>Update placement</Button>
            <SearchBar />
          </Col>
        </Row>
        <Row className="flex-row-reverse" >
          <Col xs="auto" className="d-flex align-items-end gap-1">
            <Button className="btn-sm" variant="outline-info" ref={target} onClick={() => setShowRangeInput(!showRangeInput)}>Choose months</Button>
            <Button className="btn-sm" onClick={clearDynamicView} variant="outline-danger">Clear</Button>
          </Col>
          <MonthRangeInput show={showRangeInput} target={target} handleNewDate={updateRange} handleClose={()=> setShowRangeInput(!showRangeInput)} startDate={startDate} endDate={endDate}/>
        </Row>
        <Row style={{ height: '90%' }}>
          <Col className="custom-border2" > <DesksTable refreshKey={placementVersion} viewMonths={months}/> </Col>
        </Row>
      </Container>
      <div>
        < AddPlacement show={addPlacementShow} onHide={handleClose} onPlacementAdded={handlePlacementAdded} />
        < UpdatePlacement show={updatePlacementShow} onHide={handleUpdateClose} onPlacementUpdated={handlePlacementAdded} />
      </div>
    </>
  )

}

export default DeskPage; 