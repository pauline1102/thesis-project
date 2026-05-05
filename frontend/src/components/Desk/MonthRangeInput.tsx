import { useState } from "react";
import { Button, Overlay, Popover, PopoverBody, PopoverHeader } from "react-bootstrap"
import '../../styles/Desk.css';
import '../../styles/Buttons.css';
import "../../styles/Popover.css";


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

    const isChanged = localStart.getTime() !== startDate.getTime() && localEnd.getTime() !== endDate.getTime();

    const isValid = !localStart || !localEnd || localStart <= localEnd;

    const handleNewStartDate = (event: React.ChangeEvent<HTMLInputElement>) => {
        if(event.currentTarget.value === ""){
            setLocalStart(startDate);
        }else{
            setLocalStart(new Date(event.currentTarget.value + "-01"));
        }
    }
    const handleNewEndDate = (event: React.ChangeEvent<HTMLInputElement>) => {
        if(event.currentTarget.value === ""){
            setLocalEnd(endDate);
        }else{
            setLocalEnd(new Date(event.currentTarget.value + "-01"));
        }
    }

    const handleSaving = () => {
        handleNewDate(localStart, localEnd);
        handleClose();
    }

    const handleCancel = () => {
        setLocalStart(startDate);
        setLocalEnd(endDate);
        handleClose();
    }

    return (
        <Overlay target={target.current} show={show} placement="bottom" rootClose={true} onHide={handleCancel}>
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
                            <Button disabled={!isChanged || !isValid} onClick={handleSaving} className="btn-sm m-1" variant="add" >Save</Button>
                            <Button onClick={handleCancel} className="btn-sm m-1" variant="secondary">Cancel</Button>
                        </div>
                    </div>
                </PopoverBody>
            </Popover>
        </Overlay>
    )
}