import { useEffect, useState } from "react";
import Select, { type ActionMeta, type SingleValue } from 'react-select';
import type { PlacementOption } from "src/types/PlacementOption";
import type { Person } from "@Shared/Person";
import { Button, Form, Offcanvas, OffcanvasBody, OffcanvasHeader, OffcanvasTitle } from "react-bootstrap";
import '../../styles/Placement.css';
import type { Placement } from "@Shared/Placement";
import { DialogueBox } from "./DialogueBox";
import type { OffCanvasProps } from "src/types/OffCanvasProps";
import { GenericOffCanvas } from "../OffCanvas/OffCanvas";

/**
 * Helper function to format dates for backend readability
 * @param date The date to format
 * @returns The formatted date ('yyyy-mm-dd')
 */
function formatDate(date: string): string {
    const x = new Date(date);
    return x.toLocaleDateString('en-CA');
}


// Empty placement - used as initial state and to reset placement state
const emptyPlacement = { personId: "", deskId: "", validFrom: "", validTo: null };

/**
 * UpdatePlacement form component - used to update a placement's validTo date
 * @param props {@link DeletePlacementProps} 
 * @returns UpdatePlacement component
 */
export function DeletePlacement(props: OffCanvasProps) {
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
    const [showDelTask, setShowDelTask] = useState(false);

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
            const res = await fetch(`${import.meta.env.VITE_API_URL}/placements/${placement.personId}`);
            if (!res.ok) {
                throw new Error('Failed to load placements from backend');
            }
            const data = await res.json();
            const options = data.map((p: Placement) =>
            ({
                value: JSON.stringify({ deskId: p.deskId, validFrom: formatDate(p.validFrom) }),
                label: `Desk: ${p.deskId}, Valid from: ${formatDate(p.validFrom)}, Valid to: ${p.validTo === null ? "" : formatDate(p.validTo)}`
            }))
            setPlacementOptions(options);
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
        props.onNewVersion();
        // Alerts user that the placement was successfully deleted
        alert("Placement deleted");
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
    async function submitDelete(): Promise<void> {
        setShowDelTask(false); 
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/placements/`,
                {
                    method: 'DELETE',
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
                alert(res.statusText);
                return;
            }
            success();
        } catch (error) {
            console.log("Error deleting placement");
        } finally {
            console.log("deletePlacement triggered");
        }
    }

    /** 
    * Helper function to handle select input change the form
    * @param event Created event when an option is selected or cleared
    */
    const handleSelectChange = (inputValue: SingleValue<PlacementOption>, actionMeta: ActionMeta<PlacementOption>) => {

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

        }
        // Handles if a select field is cleared
        else if (actionMeta.action === 'clear') {
            if (actionMeta.name === 'Person') {
                resetForm();
            }
            else if (actionMeta.name === 'Placement') {
                placementCopy.deskId = "";
                setPlacement(placementCopy);
                setSelectedPlacement(null);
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

    function handleOpenModal(event:React.SubmitEvent){
        event.preventDefault();
        setShowDelTask(true);
    }

    return(
        <div>
            <GenericOffCanvas
                show={props.show}
                onHide={props.onHide}
                title={"Add new guest"} 
            >
                 <Form onSubmit={handleOpenModal}>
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
                            />
                        </Form.Group>

                        <Form.Group className="mb-3" id="formButtons">
                            <Button className="formButton" variant="primary" type="submit"> Delete </Button>
                            <Button className="formButton" variant="secondary"onClick={handleClose}> Cancel </Button>
                        </Form.Group>
                    </Form>
            </GenericOffCanvas>
            <DialogueBox show={showDelTask} onHide={() => setShowDelTask(false)} onPlacementDeleted={submitDelete}/>
        </div>
    )
    return (
        <div>
            <Offcanvas
                show={props.show}
                onHide={props.onHide}
                placement="end"
                backdrop={false}
                scroll={false}
            >
                <OffcanvasHeader>
                    <OffcanvasTitle>
                        Delete a Placement
                    </OffcanvasTitle>
                </OffcanvasHeader>

                <OffcanvasBody>
{/* submitDelete */}
                    <Form onSubmit={handleOpenModal}>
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
                            />
                        </Form.Group>

                        <Form.Group className="mb-3" id="formButtons">
                            <Button className="formButton" variant="primary" type="submit"> Delete </Button>
                            <Button className="formButton" variant="secondary"onClick={handleClose}> Cancel </Button>
                        </Form.Group>
                    </Form>
                </OffcanvasBody>

            </Offcanvas>
            <DialogueBox show={showDelTask} onHide={() => setShowDelTask(false)} onPlacementDeleted={submitDelete}/>
        </div>

    )
}