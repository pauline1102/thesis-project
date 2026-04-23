import { useState } from "react";
import Select, { type ActionMeta, type SingleValue } from 'react-select';
import { Form } from 'react-bootstrap';
import type { Person } from "@Shared/Person";
import type { Desk } from '@Shared/IDesk';
import type { Placement } from '@Shared/Placement';
import type { SelectOption } from "../../types/SelectOption";
import '../../styles/Placement.css';
import '../../styles/Buttons.css';
import type { OffCanvasProps } from "../../types/OffCanvasProps";
import { GenericOffCanvas } from "../SidebarForm/OffCanvas";
import { GenericFormGroup } from "../SidebarForm/FormGroup";
import { FormActions } from "../SidebarForm/FormActions";
import { useSelectOptions } from "../SidebarForm/useSelectOptions";

// Empty placement - used as initial state and to reset placement state
const emptyPlacement = { personId: "", deskId: "", validFrom: "", validTo: null };

/**
 * AddPlacement form component - used to add placement
 * @param props {@link AddPlacementProps} 
 * @returns AddPlacement component
 */
export function AddPlacement(props: OffCanvasProps) {
    const [placement, setPlacement] = useState<Placement>(emptyPlacement);
    // Configuration for Select element - whether it's clearable or not
    const [isClearable] = useState(true);
    // Configuration for Select element - whether it's searchable or not
    const [isSearchable] = useState(true);

    // the list of desks to choose from in the People-Select component using the custom hook
    const deskOptions = useSelectOptions<Desk>(
        '/desks/',
        (d) => ({
            value: d.id,
            label: d.id
        })
    );
    // the list of people to choose from in the People-Select component using the custom hook
    const peopleOptions = useSelectOptions<Person>(
        '/persons/',
        (p) => ({
            value: String(p.id),
            label: `${p.fullname} (${p.ituusername || p.email || ""})`
        })
    );

    /** Helper function that defines behavior of form-component when placement is successfully added */
    function success() {
        // placement state is reset
        setPlacement(emptyPlacement);
        // hides the form
        props.onHide();
        // increments placements version --> triggers rerendering of Desks table
        props.onNewVersion();
        // Gives user information that placement was successfully added
        alert("Placement added");
    }

    /** 
     * Helper function to submit new placement - with guard against assigning a person to more than one desk at once
     * @param event Created event when the submit button is clicked 
     */
    async function submitNewPlacement(event: React.SubmitEvent): Promise<void> {
        event.preventDefault();
        const token = localStorage.getItem('token');
        if (!token) {
            alert(`You are not logged in`);
            return;
        };
        //console.log(placement.validFrom, placement.validTo);
        if (placement.validTo !== null && placement.validFrom > placement.validTo) {
            alert("Valid from is later than Valid to");
            return;
        };
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/placements/`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(placement)
                }
            );
            if (!res.ok) {
                const data = await res.json();
                // if Person in the placement already has a desk in the given timeperiod, 
                // the user is asked to confirm the current placement
                /* if (data.requiresConfirmation) {
                    const approved = window.confirm(data.message);

                    if (approved) {
                        // if user approves the placement, submitWithOverride is called, that adds placements as usual
                        await submitWithOverride();
                    }
                    return;
                } */
                console.log(data.error);
                alert(data.error);
                return;
            }
            success();

        } catch (error) {
            console.log("Error adding placement to database");
        } finally {
            console.log("submitNewPlacement triggered");
        }
    }

    /** Posts the new placement to the backend */
    /* async function submitWithOverride() {
        const token = localStorage.getItem('token');
        const res = await fetch(`${import.meta.env.VITE_API_URL}/placements/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                personId: placement.personId,
                deskId: placement.deskId,
                validFrom: placement.validFrom,
                validTo: placement.validTo,
                overrideWarning: true
            })
        });
        if (res.ok) {
            success();
        }
    } */

    /** 
     * Helper function to handle input change in the dates input fields 
     * @param event Created event when a date is inputted in the form
     */
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {

        const { name, value } = event.target;

        if (name === "validFrom") {
            setPlacement({ ...placement, validFrom: value + "-01" });
        }
        else if (name === "validTo") {
            // OBS value === null or '' ?? 
            const newValidTo = value === null ? null : value + "-01";
            setPlacement({ ...placement, validTo: newValidTo });
        }
        console.log(placement);
    }

    /** 
     * Helper function to handle select input change the form
     * @param event Created event when an option is selected
     */
    const handleSelectChange = (inputValue: SingleValue<SelectOption>, actionMeta: ActionMeta<SelectOption>) => {

        if (actionMeta.action === 'select-option') {
            if (actionMeta.name === "Person") {
                setPlacement({ ...placement, personId: String(inputValue!.value) });
            }
            else if (actionMeta.name === "Desk") {
                setPlacement({ ...placement, deskId: inputValue!.value });
            }
        }
    }

    /**
     * Handles closing the form without submitting
     */
    function handleClose() {
        props.onHide();
        setPlacement(emptyPlacement);
    }

    return (
        <GenericOffCanvas
            show={props.show}
            onHide={props.onHide}
            title={"Add placement"}
        >
            <Form onSubmit={submitNewPlacement}>
                <GenericFormGroup label="Employee:" required className="mb-3">
                    <Select
                        className="basic-select"
                        classNamePrefix="select"
                        isClearable={isClearable}
                        isSearchable={isSearchable}
                        options={peopleOptions}
                        required={true}
                        name="Person"
                        onChange={handleSelectChange}
                    />
                </GenericFormGroup>

                <GenericFormGroup label="Desk:" required className="mb-3">
                    <Select
                        className="basic-select"
                        classNamePrefix="select"
                        isClearable={isClearable}
                        isSearchable={isSearchable}
                        options={deskOptions}
                        required={true}
                        name="Desk"
                        onChange={handleSelectChange}
                    />
                </GenericFormGroup>

                <div id="dates">
                    <GenericFormGroup label="Valid from:" required className="mb-3">
                        <Form.Control type="month" name="validFrom" required={true} onChange={handleInputChange} />
                    </GenericFormGroup>

                    <GenericFormGroup label="Valid to:" className="mb-3">
                        <Form.Control type="month" name="validTo" onChange={handleInputChange} />
                    </GenericFormGroup>
                </div>

                <FormActions submitText="Add" submitVariant="add" onCancel={handleClose} disableSubmit={!placement.deskId || !placement.personId || !placement.validFrom} />

            </Form>
        </GenericOffCanvas>
    )
}
