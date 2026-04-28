import { useState } from "react";
import Select, { type ActionMeta, type SingleValue } from 'react-select';
import type { SelectOption } from "../../types/SelectOption";
import type { Person } from "@Shared/Person";
import { Form } from "react-bootstrap";
import '../../styles/Placement.css';
import '../../styles/Buttons.css';
import type { Placement } from "@Shared/Placement";
import { GenericOffCanvas } from "../SidebarForm/OffCanvas";
import type { OffCanvasProps } from "../../types/OffCanvasProps";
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
const header = "Update placement:";
/**
 * UpdatePlacement form component - used to update a placement's validTo date
 * @param props {@link UpdatePlacementProps} 
 * @returns UpdatePlacement component
 */
export function UpdatePlacement(props: OffCanvasProps) {
    const [placement, setPlacement] = useState<Placement>(emptyPlacement);
    // Configuration for Select element - whether it's clearable or not
    const [isClearable] = useState(true);
    // Configuration for Select element - whether it's searchable or not
    const [isSearchable] = useState(true);
    // The selected placement to update
    const [selectedPlacement, setSelectedPlacement] = useState<SingleValue<SelectOption>>(null);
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
        // Alerts user that the placement was successfully updated
        addToast(header, "Placement successfully updated");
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
    async function submitUpdate(event: React.SubmitEvent): Promise<void> {
        event.preventDefault();
        const token = localStorage.getItem('token');
        if (!token) {
            addAlert("OBS!", `You are not logged in`);
            return;
        };
        if (placement.validTo !== null && placement.validFrom > placement.validTo) {
            addAlert(header, "The valid from date cannot be later than the valid to date");
            return;
        }
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/placements/`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(placement)
                }
            );
            if (!res.ok) {
                const data = await res.json();
                console.log(data.error);
                addAlert(header, data.error);
                return;
            }
            success();
        } catch (error) {
            console.log("Error updating placement");
        } finally {
            console.log("updatePlacement triggered");
        }
    }

    /** 
     * Helper function to handle input change in the dates input fields 
     * @param event Created event when a date is inputted in the form
     */
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        if (name === "validTo") {
            setPlacement({ ...placement, validTo: value + "-01" });
        }
        console.log("after valid to select: ", placement);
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
                setPlacement({ ...placement, personId: String(inputValue!.value) });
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

    return (
        <GenericOffCanvas
            show={props.show}
            onHide={props.onHide}
            title={"Update \"Valid to\" for a placement"}
        >
            <Form onSubmit={submitUpdate}>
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

                <GenericFormGroup label="New valid to:" className="mb-3">
                    <Form.Control type="month" name="validTo" onChange={handleInputChange} disabled={!placement.personId} />
                </GenericFormGroup>

                <FormActions submitText="Update" submitVariant="add" onCancel={handleClose} disableSubmit={!placement.deskId || !placement.personId || !placement.validFrom} />


            </Form>
        </GenericOffCanvas>
    )
}