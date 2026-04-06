import { useState } from "react";
import { Button, Overlay, Popover, PopoverBody, PopoverHeader } from "react-bootstrap"
import '../../styles/Desk.css';

type MonthRangeTypeProps = {
    show: boolean;
    target: React.RefObject<HTMLElement | null>;
    handleNewDate: (newStart: Date, newEnd: Date) => void;
    handleClose: () => void;
    startDate: Date;
    endDate: Date;
}
export function MonthRangeInput({ show, target, handleNewDate, handleClose, startDate, endDate }: MonthRangeTypeProps) {
    const [localStart, setLocalStart] = useState<Date>(startDate);
    const [localEnd, setLocalEnd] = useState<Date>(endDate);
    /*  const [show, setShow] = useState(false);
     const target = useRef(null); */

    
    const isChanged = localStart.getTime() !== startDate.getTime() && localEnd.getTime() !== endDate.getTime();

    const isValid = localStart <= localEnd; 

    const handleNewStartDate = (event: React.ChangeEvent<HTMLInputElement>) => {
        console.log(event.currentTarget.value + "-01");
        setLocalStart(new Date(event.currentTarget.value + "-01"));
    }
    const handleNewEndDate = (event: React.ChangeEvent<HTMLInputElement>) => {
        console.log(event.currentTarget.value + "-01");
        setLocalEnd(new Date(event.currentTarget.value + "-01"));
    }

    const handleSaving = () => {
        if (localStart < localEnd) {
            handleNewDate(localStart, localEnd);
        } else {
            alert("Start date has to be before end date")
        }
        handleClose();
    }
    return (
        <Overlay target={target.current} show={show} placement="bottom">
            <Popover>
                <PopoverHeader>Pick a new time range</PopoverHeader>
                <PopoverBody>
                    <div id="monthRangeOverlay">
                        <p className="monthDatePickers">
                            <label>New start date:</label>
                            <input type="month" name="fromDate" required={true} onChange={handleNewStartDate} />
                        </p>
                        <p className="monthDatePickers">
                            <label>New end date:</label>
                            <input type="month" name="toDate" required={true} onChange={handleNewEndDate} />
                        </p>
                        <div id="monthFormButtons">
                            <Button disabled={ !isChanged || !isValid } onClick={handleSaving} className="btn-sm m-1">Save</Button>
                            <Button onClick={handleClose} className="btn-sm m-1" variant="outline-danger">Cancel</Button>
                        </div>
                        

                    </div>
                </PopoverBody>

            </Popover>

        </Overlay>
    )
}