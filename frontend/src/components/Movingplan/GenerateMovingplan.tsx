import { Overlay, Popover, PopoverBody, PopoverHeader, Form } from "react-bootstrap"
import { GenericFormGroup } from "../SidebarForm/FormGroup";
import { FormActions } from "../SidebarForm/FormActions";
import { useState } from "react";

type MovingplanInputProps = {
    show: boolean;
    target: React.RefObject<HTMLElement | null>;
    handleClose: () => void;
}


export function GenerateMovingplan(props: MovingplanInputProps) {
    const [relocationMonth, setRelocationMonth] = useState<string>()

    async function submitRelocationMonth(event: React.SubmitEvent): Promise<void> {
        event.preventDefault();

        console.log(relocationMonth);

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/movingplans/${relocationMonth}`)

            const blob = await res.blob();

            const url = window.URL.createObjectURL(blob);
            // window.open(url, '_blank'); // Used to open in browser
            const a = document.createElement('a');
            a.href = url;
            a.download = `movingplan_${relocationMonth}.pdf`;
            a.click();
            window.URL.revokeObjectURL(url); // Clean up memory

            if (!res.ok) {
                const data = await res.blob();
                alert(data);
                return;
            }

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
        <Overlay target={props.target.current} show={props.show} placement="bottom" >
            <Popover>
                <PopoverHeader>Generate moving plan for a chosen month </PopoverHeader>
                < PopoverBody >
                    <Form onSubmit={submitRelocationMonth}>
                        <GenericFormGroup label="Relocation month:" required className="mb-3">
                            <Form.Control type="month" name="month" required={true} onChange={handleInputChange} />
                        </GenericFormGroup>
                        <FormActions submitText="Generate" submitVariant="add" onCancel={props.handleClose} />
                    </Form>
                </PopoverBody>
            </Popover>
        </Overlay>
    )
}