import type { Person } from "@Shared/Person";
import { useState } from "react";
import { Form } from "react-bootstrap";
import { GenericOffCanvas } from "../SidebarForm/OffCanvas";
import type { OffCanvasProps } from "../../types/OffCanvasProps";
import { inputChangeHandler } from "../SidebarForm/InputHandlers";
import { GenericFormGroup } from "../SidebarForm/FormGroup";
import { FormActions } from "../SidebarForm/FormActions";
import { useToasts } from "../Alerts/ToastContext";
import '../../styles/Buttons.css';
import { useAlerts } from "../Alerts/AlertContext";

const emptyPlaceholder = { id: -1, fullname: "" };
const header = "Add placeholder:";

/**
 * AddPlaceholder form component - used to add a new placeholder
 * @param props {@link AddPlaceholderProps} 
 * @returns AddPlaceholder component
 */
export function AddPlaceholder(props: OffCanvasProps) {
    // States
    const [placeholder, setPlaceholder] = useState<Person>(emptyPlaceholder);
    const { addToast } = useToasts();
    const { addAlert } = useAlerts();

    /** Helper function that defines behavior of form-component when a new placeholder is successfully added */
    function success() {
        setPlaceholder(emptyPlaceholder);
        // hides the form
        props.onHide();
        // increments page version --> triggers rerendering of People table
        props.onNewVersion();
        // Gives user information that placeholder was successfully added
        addToast(header, "Placeholder successfully added!");
    }

    async function submitNewPlaceholder(event: React.SubmitEvent): Promise<void> {
        event.preventDefault();
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                addAlert("OBS!", "You are not logged in")
                return;
            };
            const res = await fetch(`${import.meta.env.VITE_API_URL}/placeholders/`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(placeholder)
                }
            );
            if (!res.ok) {
                const data = await res.json();
                addAlert(header, data.error);
                return;
            }
            success();
        } catch (error) {
            console.log("Error adding placeholder to the database: ", error);
        }
    }

    /** 
     * Helper function to handle input change in input fields 
     * @param event Created event when something is inputted in the form
     */
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        inputChangeHandler(setPlaceholder, event);
        console.log(placeholder);
    }

    /**
     * Handles closing the form without submitting
     */
    function handleClose() {
        props.onHide();
        setPlaceholder(emptyPlaceholder);
    }

    return (
        <GenericOffCanvas
            show={props.show}
            onHide={props.onHide}
            title={"Add new placeholder"}
        >
            <Form onSubmit={submitNewPlaceholder}>
                <GenericFormGroup label="Fullname or alias" required className="mb-3">
                    <Form.Control name="fullname" required={true} onChange={handleInputChange} />
                </GenericFormGroup>
                <FormActions submitText="Add" submitVariant="add" onCancel={handleClose} disableSubmit={!placeholder.fullname} />
            </Form>
        </GenericOffCanvas>
    )
}