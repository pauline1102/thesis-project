import { useEffect, useState } from "react";
import Select, { type ActionMeta, type SingleValue } from 'react-select';
import { Button, Form, OffcanvasBody, OffcanvasHeader, OffcanvasTitle } from 'react-bootstrap';
import type { Person } from "@Shared/Person";
import Offcanvas from 'react-bootstrap/Offcanvas';
import type { Desk } from '@Shared/IDesk';
import type { Placement } from '@Shared/Placement';
import type { PlacementOption } from "../../types/PlacementOption";
import '../../styles/Placement.css';

type AddPlacementProps = {
    show: boolean;
    onHide: () => void;
    onPlacementAdded: () => void;
}

// Empty placement - used as initial state and to reset placement state
const emptyPlacement = { personId: "", deskId: "", validFrom: "", validTo: null };

/**
 * AddPlacement form component - used to add placement
 * @param props {@link AddPlacementProps} 
 * @returns AddPlacement component
 */
export function AddPlacement(props: AddPlacementProps) {
    const [placement, setPlacement] = useState<Placement>(emptyPlacement);
    // Configuration for Select element - whether it's clearable or not
    const [isClearable] = useState(true);
    // Configuration for Select element - whether it's searchable or not
    const [isSearchable] = useState(true);
    // the list of people to choose from in the People-Select component
    const [peopleOptions, setPeopleOptions] = useState<PlacementOption[]>();
    // the list of desks to choose from in the Desks-Select component
    const [deskOptions, setDeskOptions] = useState<PlacementOption[]>();

    // Fetch people from the backend
    const getPeople = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/persons/`);
            if (!res.ok) {
                throw new Error('Failed to load people from backend');
            }
            const data = await res.json();
            const options = data.map((p: Person) => ({ value: String(p.id), label: p.fullname + (` (${p.ituusername || p.email || ""})`) }))
            setPeopleOptions(options);
        } catch (err: any) {
            console.log("Error")
        }
    };
    useEffect(() => {
        getPeople();
    }, []);

    // Fetch list of desks from the backend
    const getDesks = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/desks/`);
            if (!res.ok) {
                throw new Error('Failed to load desks from backend');
            }
            const data = await res.json();
            const options = data.map((d: Desk) => ({ value: d.id, label: d.id }))
            setDeskOptions(options);
        } catch (err: any) {
            console.log("Error")
        }
    };
    useEffect(() => {
        getDesks();
    }, []);

    /** Helper function that defines behavior of form-component when placement is successfully added */ 
    function success() {
        // placement state is reset
        setPlacement(emptyPlacement);
        // hides the form
        props.onHide();
        // increments placements version --> triggers rerendering of Desks table
        props.onPlacementAdded();
        // Gives user information that placement was successfully added
        alert("Placement added");
    }

    /** 
     * Helper function to submit new placement - with guard against assigning a person to more than one desk at once
     * @param event Created event when the submit button is clicked 
     */
    async function submitNewPlacement(event: React.SubmitEvent): Promise<void> {
        event.preventDefault();
        console.log(placement.validFrom, placement.validTo);
        if (placement.validTo !== null && placement.validFrom > placement.validTo) {
            alert("Valid from is later than Valid to");
            return;
        }
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/placements/`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        personId: placement.personId,
                        deskId: placement.deskId,
                        validFrom: placement.validFrom,
                        validTo: placement.validTo
                    })
                }
            );
            if (!res.ok) {
                const data = await res.json();
                // if Person in the placement already has a desk in the given timeperiod, 
                // the user is asked to confirm the current placement
                if (data.requiresConfirmation) {
                    const approved = window.confirm(data.message);

                    if (approved) {
                        // if user approves the placement, submitWithOverride is called, that adds placements as usual
                        await submitWithOverride();
                    }
                    return;
                }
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
    async function submitWithOverride() {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/placements/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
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
            console.log(res.body);
            success();
        }
    }

    /** 
     * Helper function to handle input change in the dates input fields 
     * @param event Created event when a date is inputted in the form
     */
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        let placementCopy = placement;
        const name = event.target.name;
        const value = event.target.value;
        if (name === "validFrom") {
            placementCopy.validFrom = value + "-01";
            console.log(placementCopy);
        }
        else if (name === "validTo") {
            // OBS value === null or '' ?? 
            placementCopy.validTo = value === null ? null : value + "-01";
            console.log(placementCopy);
        }

        setPlacement(placementCopy);
        console.log(placement);

    }

    /** 
     * Helper function to handle select input change the form
     * @param event Created event when an option is selected
     */
    const handleSelectChange = (inputValue: SingleValue<PlacementOption>, actionMeta: ActionMeta<PlacementOption>) => {

        console.log("inputValue: ", inputValue);
        console.log(actionMeta.action);

        if (actionMeta.action === 'select-option') {
            let placementCopy = placement;

            if (actionMeta.name === "Person") {
                placementCopy.personId = String(inputValue!.value);
            }
            else if (actionMeta.name === "Desk") {
                placementCopy.deskId = inputValue!.value;
            }

            setPlacement(placementCopy);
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
        <Offcanvas
            show={props.show}
            onHide={props.onHide}
            placement="end"
            backdrop={false}
            scroll={false}
        >
            <OffcanvasHeader>
                <OffcanvasTitle>
                    Add Placement
                </OffcanvasTitle>
            </OffcanvasHeader>

            <OffcanvasBody>
                <Form onSubmit={submitNewPlacement}>
                    <Form.Group className="mb-3">
                        <Form.Label> Employee:<span className="text-danger">*</span> </Form.Label>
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
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label> Desk:<span className="text-danger">*</span> </Form.Label>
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
                    </Form.Group>
                    <div id="dates">
                        <Form.Group className="mb-3">
                            <Form.Label> Valid from:<span className="text-danger">*</span> </Form.Label> <br />
                            <input type="month" name="validFrom" required={true} onChange={handleInputChange} />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label> Valid to: </Form.Label><br />
                            <input type="month" name="validTo" onChange={handleInputChange} />
                        </Form.Group>
                    </div>
                    <Form.Group className="mb-3" id="formButtons">
                        <Button className="formButton" type="submit"> Submit </Button>
                        <Button className="formButton" onClick={handleClose}> Cancel </Button>
                    </Form.Group>
                </Form>
            </OffcanvasBody>
        </Offcanvas>
    )
}
