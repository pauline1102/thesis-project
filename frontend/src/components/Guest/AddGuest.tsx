import type { Person } from "@Shared/Person";
import { useState } from "react";
import { Form } from "react-bootstrap";
import { GenericOffCanvas } from "../SidebarForm/OffCanvas";
import type { OffCanvasProps } from "../../types/OffCanvasProps";
import '../../styles/Buttons.css';
import { GenericFormGroup } from "../SidebarForm/FormGroup";
import { FormActions } from "../SidebarForm/FormActions";
import { inputChangeHandler } from "../SidebarForm/InputHandlers";


const emptyGuest = { id: -1, fullname: "", email: "", startdate: "", enddate: undefined };

/**
 * AddGuest form component - used to add a new guest
 * @param props {@link AddGuestProps} 
 * @returns AddGuest component
 */
export function AddGuest(props: OffCanvasProps) {
    // States
    const [guest, setGuest] = useState<Person>(emptyGuest);


    /** Helper function that defines behavior of form-component when a new guest is successfully added */
    function success() {
        setGuest(emptyGuest);
        // hides the form
        props.onHide();
        // increments page version --> triggers rerendering of People table
        props.onNewVersion();
        // Gives user information that placement was successfully added
        alert("New guest added");
    }

    async function submitNewGuest(event: React.SubmitEvent): Promise<void> {
        event.preventDefault();
        if (guest.enddate !== null && guest.startdate! > guest.enddate!) {
            alert("The start date is later than the end date");
            return;
        }
        try {
            const token = localStorage.getItem('token');
            if(!token) {
                alert(`You are not logged in`);
                return; 
            };
            const res = await fetch(`${import.meta.env.VITE_API_URL}/guests/`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(guest)
                }
            );
            if (!res.ok) {
                const data = await res.json();
                alert(data.error.message);
                return;
            }
            success();
        } catch (error) {
            console.log("Error adding guest to the database: ", error);
        }
        }
    

    /** 
     * Helper function to handle input change in the input fields 
     * @param event Created event when a date is inputted in the form
     */
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        inputChangeHandler(setGuest, event);
        console.log(guest);
    }

    /**
     * Handles closing the form without submitting
     */
    function handleClose() {
        props.onHide();
        setGuest(emptyGuest);
    }

    return (
        <GenericOffCanvas
            show={props.show}
            onHide={props.onHide}
            title={"Add a new guest"}
        >
            <Form onSubmit={submitNewGuest}>
                <GenericFormGroup label="Full name:" required className="mb-3">
                    <div>
                        <Form.Control name="fullname" required={true} onChange={handleInputChange} />
                    </div>
                </GenericFormGroup>

                <GenericFormGroup label="Email address:" required className="mb-3" controlId="formBasicEmail">
                    <Form.Control type="email" name="email" onChange={handleInputChange} />
                </GenericFormGroup>

                <div id="dates">
                    <GenericFormGroup label="Start date:" required className="mb-3">
                        <Form.Control type="date" name="startdate" required={true} onChange={handleInputChange} />
                    </GenericFormGroup>

                    <GenericFormGroup label="End date:" className="mb-3">
                        <Form.Control type="date" name="enddate" onChange={handleInputChange} />
                    </GenericFormGroup>
                </div>

                <FormActions submitText="Add" submitVariant="add" onCancel={handleClose} disableSubmit={(!guest.fullname || !guest.startdate || !guest.email)} />
            </Form>
        </GenericOffCanvas>
    )
}