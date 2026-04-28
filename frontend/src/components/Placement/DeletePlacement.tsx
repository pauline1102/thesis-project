import { useState } from "react";
import Select, { type ActionMeta, type SingleValue } from 'react-select';
import type { SelectOption } from "../../types/SelectOption";
import type { Person } from "@Shared/Person";
import { Form } from "react-bootstrap";
import '../../styles/Placement.css';
import '../../styles/Buttons.css';
import type { Placement } from "@Shared/Placement";
import { DialogueBox } from "../Alerts/DialogueBox";
import type { OffCanvasProps } from "../../types/OffCanvasProps";
import { GenericOffCanvas } from "../SidebarForm/OffCanvas";
import { GenericFormGroup } from "../SidebarForm/FormGroup";
import { FormActions } from "../SidebarForm/FormActions";
import { useSelectOptions } from "../SidebarForm/useSelectOptions";
import { useAlerts } from "../Alerts/AlertContext";
import { useToasts } from "../Alerts/ToastContext";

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
const header = "Delete placement:"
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
    // The selected placement to update
    const [selectedPlacement, setSelectedPlacement] = useState<SingleValue<SelectOption>>(null);
    const [showDelTask, setShowDelTask] = useState(false);
    const { addToast } = useToasts();
    const { addAlert } = useAlerts();

    // The list of people to choose from in the People-Select component
    const peopleOptions = useSelectOptions<Person>(
        '/persons/',
        (p) => ({
            value: String(p.id),
            label: `${p.fullname} (${p.ituusername || p.email || ""})`
        })
    );

    // The list of the chosen person's placements to choose from in the Placement-Select component
    const placementOptions = useSelectOptions<Placement>(
        placement.personId ? `/placements/${placement.personId}/` : "",
        (pl) => ({
            value: JSON.stringify({ deskId: pl.deskId, validFrom: formatDate(pl.validFrom) }),
            label: `Desk: ${pl.deskId}, Valid from: ${formatDate(pl.validFrom)}, Valid to: ${pl.validTo === null ? null : formatDate(pl.validTo)}`
        })
    );

    /** Helper function that defines behavior of form-component when placement is successfully updated */
    function success() {
        // The form is reset
        resetForm();
        // Hides the form
        props.onHide();
        // Increments placements version --> triggers rerendering of Desks table
        props.onNewVersion();
        // Alerts user that the placement was successfully deleted
        addToast(header, "Placement successfully deleted");
    }

    /** Helper function to fully reset form and the necessary states */
    function resetForm() {
        setPlacement(emptyPlacement);
        setSelectedPlacement(null);
    }

    /**
     * Tries to update the chosen placement with a new validTo date
     * @param event Created event when the submit button is clicked
     */
    async function submitDelete(): Promise<void> {
        setShowDelTask(false);
        const token = localStorage.getItem('token');
        if (!token) {
            addAlert("OBS!", `You are not logged in`);
            return;
        };
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/placements/`,
                {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(placement)
                }
            );
            if (!res.ok) {
                const data = await res.json();
                if (res.status === 404) {
                    addAlert(header, "Couldn't find the chosen placement, please refresh the page and try again");
                } else {
                    addAlert(header, data.error ?? "Failed to delete placement");
                }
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
    const handleSelectChange = (inputValue: SingleValue<SelectOption>, actionMeta: ActionMeta<SelectOption>) => {

        // Handles if an option is selected
        if (actionMeta.action === 'select-option') {
            if (actionMeta.name === "Person") {
                setSelectedPlacement(null);
                setPlacement({ ...placement, personId: String(inputValue!.value) })
            }
            else if (actionMeta.name === "Placement") {
                setSelectedPlacement(inputValue);
                const { deskId, validFrom } = JSON.parse(inputValue!.value);
                setPlacement({ ...placement, deskId: deskId, validFrom: formatDate(validFrom) });
            }
        }
        // Handles if a select field is cleared
        else if (actionMeta.action === 'clear') {
            if (actionMeta.name === 'Person') {
                resetForm();
            }
            else if (actionMeta.name === 'Placement') {
                setPlacement({ ...placement, deskId: "" });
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

    function handleOpenModal(event: React.SubmitEvent) {
        event.preventDefault();
        setShowDelTask(true);
    }

    return (
        <div>
            <GenericOffCanvas
                show={props.show}
                onHide={props.onHide}
                title={"Delete placement"}
            >
                <Form onSubmit={handleOpenModal}>
                    <GenericFormGroup label="Person:" required className="mb-3">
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

                    <GenericFormGroup label="Chosen person's placements:" required className="mb-3">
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
                    </GenericFormGroup>

                    <FormActions submitText="Delete" submitVariant={"delete"} onCancel={handleClose} disableSubmit={!selectedPlacement}/>
                </Form>
            </GenericOffCanvas>
            <DialogueBox show={showDelTask} onHide={() => setShowDelTask(false)} onSubmit={submitDelete} title="Confirm deletion" message="Are you sure you want to delete the placement?"/>
        </div>
    )
}