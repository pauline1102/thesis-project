import { useEffect, useState } from "react";
import Select, { type ActionMeta, type SingleValue } from 'react-select';
import type { PlacementOption } from "../../types/PlacementOption";
import type { Person } from "@Shared/Person";
import { Button, Form, Offcanvas, OffcanvasBody, OffcanvasHeader, OffcanvasTitle } from "react-bootstrap";
import '../../styles/Placement.css';
import type { Placement } from "@Shared/Placement";

/**
 * Helper function to format dates for backend readability
 * @param date The date to format
 * @returns The formatted date ('yyyy-mm-dd')
 */
function formatDate(date: string): string {
    const x = new Date(date);
    return x.toLocaleDateString('en-CA');
}

type UpdatePlacementProps = {
    show: boolean;
    onHide: () => void;
    onPlacementUpdated: () => void;
}

// Empty placement - used as initial state and to reset placement state
const emptyPlacement = { personId: "", deskId: "", validFrom: "", validTo: null };

/**
 * UpdatePlacement form component - used to update a placement's validTo date
 * @param props {@link UpdatePlacementProps} 
 * @returns UpdatePlacement component
 */
export function UpdatePlacement(props: UpdatePlacementProps) {
    const [placement, setPlacement] = useState<Placement>(emptyPlacement);
    // Configuration for Select element - whether it's clearable or not
    const [isClearable] = useState(true);
    // Configuration for Select element - whether it's searchable or not
    const [isSearchable] = useState(true);
    // The list of people to choose from in the People-Select component
    const [peopleOptions, setPeopleOptions] = useState<PlacementOption[]>();
    // The list of the chosen person's placements to choose from in the Placement-Select component
    const [placementOptions, setPlacementOptions] = useState<PlacementOption[]>();
    // The selected placement to update
    const [selectedPlacement, setSelectedPlacement] = useState<SingleValue<PlacementOption>>(null);

    // Fetch list of people from the backend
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

    // Fetch list of the chosen person's placements from the backend
    const getPersonPlacements = async () => {
        try {
            console.log("placement.personId: ", placement.personId);
            const res = await fetch(`${import.meta.env.VITE_API_URL}/placements/${placement.personId}`);
            if (!res.ok) {
                throw new Error('Failed to load placements from backend');
            }
            const data = await res.json();
            const options = data.map((p: Placement) => 
                ({ value: JSON.stringify({ deskId: p.deskId, validFrom: formatDate(p.validFrom) }), 
                   label: `Desk: ${p.deskId}, Valid from: ${formatDate(p.validFrom)}, Valid to: ${p.validTo === null ? null : formatDate(p.validTo)}` }))
            setPlacementOptions(options);
            console.log("getPersonPlacements triggered");
        } catch (err: any) {
            console.log("Error")
        }
    };
    // Updates if a new person is selected
    useEffect(() => {
        if (placement.personId) {
            getPersonPlacements();
        } else {
            resetForm();
        }
    }, [placement.personId]);

    /** Helper function that defines behavior of form-component when placement is successfully updated */ 
    function success() {
        // The form is reset
        resetForm();
        // Hides the form
        props.onHide();
        // Increments placements version --> triggers rerendering of Desks table
        props.onPlacementUpdated();
        // Alerts user that the placement was successfully updated
        alert("Placement updated");
    }

    /** Helper function to fully reset form and the necessary states */
    function resetForm() {
        setPlacement(emptyPlacement);
        setSelectedPlacement(null);
        setPlacementOptions([]);
    }

    /**
     * Tries to update the chosen placement with a new validTo date
     * @param event Created event when the submit button is clicked
     */
    async function submitUpdate(event: React.SubmitEvent): Promise<void> {
        event.preventDefault();
        if (placement.validTo !== null && placement.validFrom > placement.validTo) {
            alert("Valid from is later than Valid to");
            return;
        }
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/placements/`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        PersonId: placement.personId,
                        DeskId: placement.deskId,
                        ValidFrom: placement.validFrom,
                        ValidTo: placement.validTo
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
                        // if user approves the placement, submitWithOverride is called, that updates placements as usual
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
            console.log("Error updating placement");
        } finally {
            console.log("updatePlacement triggered");
        }
    }

    async function submitWithOverride() {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/placements/`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                PersonId: placement.personId,
                DeskId: placement.deskId,
                ValidFrom: placement.validFrom,
                ValidTo: placement.validTo,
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
        if (name === "validTo") {
            placementCopy.validTo = value + "-01";
        }

        setPlacement(placementCopy);
        console.log("after valid to select: ", placement);
    }

     /** 
     * Helper function to handle select input change the form
     * @param event Created event when an option is selected or cleared
     */
    const handleSelectChange = (inputValue: SingleValue<PlacementOption>, actionMeta: ActionMeta<PlacementOption>) => {

        // console.log("inputValue: ", inputValue);
        // console.log(actionMeta.action);
        let placementCopy = placement;

        // Handles if an option is selected
        if (actionMeta.action === 'select-option') {
            if (actionMeta.name === "Person") {
                setSelectedPlacement(null);
                placementCopy.personId = String(inputValue!.value);
            }
            else if (actionMeta.name === "Placement") {
                setSelectedPlacement(inputValue);
                const { deskId, validFrom } = JSON.parse(inputValue!.value);
                placementCopy.deskId = deskId;
                placementCopy.validFrom = formatDate(validFrom);
            }

            setPlacement(placementCopy);
            getPersonPlacements();
            console.log("after select-change: ", placement);

        }
        // Handles if a select field is cleared
        else if (actionMeta.action === 'clear') {
            if (actionMeta.name === 'Person') {
                resetForm();
                console.log("after person clear: ", placement);
            }
            else if (actionMeta.name === 'Placement') {
                placementCopy.deskId = "";
                setPlacement(placementCopy);
                setSelectedPlacement(null);
                console.log("after placement clear: ", placement);
            }
        }

    }

    /**
     * Handles closing the form without submitting
     */ 
    function handleClose() {
        props.onHide();
        resetForm();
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
                    Update "Valid to" for a Placement
                </OffcanvasTitle>
            </OffcanvasHeader>

            <OffcanvasBody>
                <Form onSubmit={submitUpdate}>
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
                        <Form.Label> Chosen employee's placements:<span className="text-danger">*</span> </Form.Label>
                        <Select
                            className="basic-select"
                            classNamePrefix="select"
                            isClearable={isClearable}
                            isSearchable={isSearchable}
                            options={placementOptions}
                            required={true}
                            name="Placement"
                            onChange={handleSelectChange}
                            value={selectedPlacement}
                            isDisabled={!placement.personId}
                        />
                    </Form.Group>
                    
                        <Form.Group className="mb-3">
                            <Form.Label> New valid to:<span className="text-danger">*</span> </Form.Label> <br />
                            <input type="month" name="validTo" onChange={handleInputChange} disabled={!placement.personId}/>
                        </Form.Group>
                   
                    <Form.Group className="mb-3" id="formButtons">
                        <Button className="formButton" type="submit"> Submit </Button>
                        <Button className="formButton" onClick={handleClose}> Cancel </Button>
                    </Form.Group>
                </Form>
            </OffcanvasBody>

        </Offcanvas>
    )
}