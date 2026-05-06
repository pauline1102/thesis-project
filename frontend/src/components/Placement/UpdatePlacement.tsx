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
import { DisplayPlacement } from "./DisplayPlacement";
import { useAlerts } from "../Alerts/AlertContext";
import { useToasts } from "../Alerts/ToastContext";
import { formatDateToBackend, formatFullDate } from "@Shared/functions/formatDate";
import { getLastDateOfMonth } from './AddPlacement';

// Empty placement - used as initial state and to reset placement state
const emptyPlacement = { personId: "", deskId: "", validFrom: "", validTo: null };
const header = "Update placement";
type formError = {
    hasError: boolean,
    errorMessage: string;
}

const noError = { hasError: false, errorMessage: '' }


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
    // the selected validTo in form
    const [selectedValidTo, setSelectedValidTo] = useState<string>('');
    // indicates whether the validTo value of placement has been changed from the value loaded from the database
    const [validToChanged, setValidToChanged] = useState<boolean>(false);
    // sets error for the 'new valid to' form field
    const [hasError, setHasError] = useState<formError>(noError);
    // the placement loaded from the database. Is used to keep track of if validTo is changed
    const [OGPlacement, setOGPlacement] = useState<Placement>(emptyPlacement);
    // keeps track of whether the 'remove set valid to' checkbox is checked or not - initial value: not checked
    const [validToChecked, setValidToChecked] = useState<boolean>(false);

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
            value: JSON.stringify({ deskId: pl.deskId, validFrom: pl.validFrom, validTo: pl.validTo === null ? null : formatDateToBackend(pl.validTo) }),
            label: `Desk: ${pl.deskId}, Valid from: ${formatFullDate(pl.validFrom)}, Valid to: ${pl.validTo === null ? 'Indefinite' : formatFullDate(pl.validTo)}`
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
        // sets no error-value for 'new validTo' field
        setHasError(noError);
        // resets validToChanged
        setValidToChanged(false);
        // sets placement to empty
        setPlacement(emptyPlacement);
        // resets selectedPlacement
        setSelectedPlacement(null);
        // resets selectedValidTo
        setSelectedValidTo('');
        // resets validToChecked
        setValidToChecked(false);
    }

    function resetValidTo() {
        setHasError(noError);
        setValidToChanged(false);
        setSelectedValidTo('');
        setValidToChecked(false);
    }

    /**
     * Tries to update the chosen placement with a new validTo date
     * @param event Created event when the submit button is clicked
     */
    async function submitUpdate(event: React.SubmitEvent): Promise<void> {
        event.preventDefault();
        // checks if validFrom is later than valid to, and sends alert to user
        if (placement.validTo !== null && placement.validFrom > placement.validTo) {
            addAlert(header, "The valid from date cannot be later than the valid to date");
            return;
        }

        try {
            // token 
            const token = localStorage.getItem('token');
            if (!token) {
                addAlert("OBS!", `You are not logged in`);
                return;
            };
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

        // value is fx Date
        const { name, value } = event.target;
        // console.log("input change value: ", value);
        // Empty value happens in case of user selecting "clear" in the validTo input field
        if (value === '') {
            // when user clears input field, we reset the error for the date input field
            setHasError(noError);
            // ensure that validTo is marked as not changed
            setValidToChanged(false);
            // resets selected valid to value
            setSelectedValidTo('');
            // resets placement to the original placement value (from database)
            setPlacement({ ...placement, validTo: OGPlacement.validTo })
            return;
        }
        // checks whether the selected value is equal to the existing valid to
        if (OGPlacement.validTo !== null && OGPlacement.validTo === getLastDateOfMonth(value)) {
            setSelectedValidTo(value);
            setValidToChecked(false);
            // sets error
            setHasError({ hasError: true, errorMessage: "This is the current value of the valid to date. You need to pick a new valid to-date." });
            // ensure that you cannot update placement, because the value has not changed
            setValidToChanged(false);
            return;
        }

        if (name === "validTo") {
            // set selected validTo to the picked value
            setSelectedValidTo(value);
            // indicate that validTo has been changed to enable updating
            setValidToChanged(true);
            // set noError
            setHasError(noError);
            setValidToChecked(false);
            // update placement to the selected value
            setPlacement({ ...placement, validTo: getLastDateOfMonth(value) });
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
                setPlacement({ ...placement, personId: String(inputValue!.value) });
                setOGPlacement({ ...placement, personId: String(inputValue!.value) });
                resetValidTo(); 
            }
            else if (actionMeta.name === "Placement") {
                const { deskId, validFrom, validTo } = JSON.parse(inputValue!.value);
                const valTo = validTo === null ? null : formatDateToBackend(validTo);
                setSelectedPlacement(inputValue);
                setPlacement({ ...placement, deskId: deskId, validFrom: formatDateToBackend(validFrom), validTo: valTo });
                setOGPlacement({ ...placement, deskId: deskId, validFrom: formatDateToBackend(validFrom), validTo: valTo });
                resetValidTo(); 
            }
            //console.log(placement);
        }

        // Handles if a select field is cleared
        else if (actionMeta.action === 'clear') {
            if (actionMeta.name === 'Person') {
                resetForm();
            }
            else if (actionMeta.name === 'Placement') {
                setPlacement({ ...placement, deskId: "" });
                setSelectedPlacement(null);
                resetValidTo(); 
            }
        }
    }

    function handleRemoveValidTo(e: React.ChangeEvent<HTMLInputElement>) {
        const validTo = e.target.checked ? null : OGPlacement.validTo;
        e.target.checked ? setValidToChanged(true) : setValidToChanged(false);
        //console.log("handleRemoveValidTo",validTo)
        setValidToChecked(e.target.checked);
        setSelectedValidTo('');
        setPlacement({ ...placement, validTo: validTo });
        //console.log(placement);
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

                <GenericFormGroup label="Placement:" required className="mb-3">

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

                {(selectedPlacement) ? <DisplayPlacement deskId={OGPlacement.deskId!} validFrom={OGPlacement.validFrom} validTo={OGPlacement.validTo!} /> : undefined}
                <GenericFormGroup label="New valid to:" className="mb-3">

                    <Form.Check name="RemoveValidTo" label="Set to 'Indefinite'" checked={validToChecked} disabled={OGPlacement.validTo === null || !placement.deskId || !placement.personId || !placement.validFrom} onChange={handleRemoveValidTo} reverse style={{ marginTop: '-31px' }} />

                    <Form.Control
                        type="month"
                        name="validTo"
                        value={selectedValidTo}
                        onChange={handleInputChange}
                        disabled={!placement.personId}
                        isValid={validToChanged && !validToChecked}
                        isInvalid={hasError.hasError}
                    />

                    {/* This shows when isInvalid is true */}
                    <Form.Control.Feedback type="invalid">
                        {hasError.errorMessage}
                    </Form.Control.Feedback>
                </GenericFormGroup>

                <FormActions submitText="Update" submitVariant="add" onCancel={handleClose} disableSubmit={!placement.deskId || !placement.personId || !placement.validFrom || !validToChanged} />
            </Form>
        </GenericOffCanvas>
    )
}