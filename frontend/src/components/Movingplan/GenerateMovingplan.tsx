import { Overlay, Popover, PopoverBody, PopoverHeader, Form, Button } from "react-bootstrap"
import { GenericFormGroup } from "../SidebarForm/FormGroup";
import { FormActions } from "../SidebarForm/FormActions";
import { useState } from "react";
import { useAlerts } from "../Alerts/AlertContext";
import "../../styles/Popover.css";

type MovingplanInputProps = {
    show: boolean;
    target: React.RefObject<HTMLElement | null>;
    handleClose: () => void;
}


export function GenerateMovingplan(props: MovingplanInputProps) {
    const [relocationMonth, setRelocationMonth] = useState<string>()
    const { addAlert } = useAlerts(); 

    async function submitRelocationMonth(event: React.SubmitEvent): Promise<void> {
        event.preventDefault();

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/movingplans/${relocationMonth}`)

            if (!res.ok) {
                // Parse blob
                const data = await res.json();
                addAlert("Generate moving plan", data.message);
                return;
            }

            const blob = await res.blob();
            const url = window.URL.createObjectURL(blob);
            // window.open(url, '_blank'); // Used to open in browser instead of downloading it, change it in the backend as well
            const a = document.createElement('a');
            a.href = url;
            a.download = `movingplan_${relocationMonth}.pdf`;
            a.click();
            window.URL.revokeObjectURL(url); // Clean up memory
            success();

        } catch (error) {
            console.log("Error generating moving plan");
        } finally {
            console.log("GenerateMovingPlan triggered");
        }
    }

    function success() {
        setRelocationMonth("");
        // hides the form
        props.handleClose();
    }

    /** 
     * Helper function to handle input change in the input fields 
     * @param event Created event when a date is inputted in the form
     */
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRelocationMonth(event.target.value);
    }

    return (
        <Overlay target={props.target.current} show={props.show} placement="bottom" rootClose={true} onHide={success}>
            <Popover>
                <PopoverHeader>Generate moving plan for a chosen month </PopoverHeader>
                < PopoverBody >
                    <Form onSubmit={submitRelocationMonth}>
                        <GenericFormGroup label="Relocation month:" required className="mb-3">
                            <Form.Control type="month" name="month" required={true} onChange={handleInputChange} />
                        </GenericFormGroup>
                        <div id="monthFormButtons">
                            <Button disabled={!relocationMonth} type="submit" className="btn-sm m-1" variant="add" > Download </Button>
                            <Button onClick={props.handleClose} className="btn-sm m-1" variant="secondary">Cancel</Button>
                        </div>
                    </Form>
                </PopoverBody>
            </Popover>
        </Overlay>
    )
}