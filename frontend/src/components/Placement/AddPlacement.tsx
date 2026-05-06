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
import { useAlerts } from "../Alerts/AlertContext";
import { useToasts } from "../Alerts/ToastContext";


// Empty placement - used as initial state and to reset placement state
const emptyPlacement = { personId: "", deskId: "", validFrom: "", validTo: null };
const header = "Add placement";

/**
 * Returns the last day of a month as a string (e.g., "2024-02-29")
 * @param yearMonth - Format "YYYY-MM"
 */
export const getLastDateOfMonth = (yearMonth: string): string => {
    const [y, m] = yearMonth.split("-").map(Number);
    // We use 'm' directly because it's already 1-indexed from the string,
    // effectively acting as the "next" month for the Date constructor.
    const lastDay = new Date(y, m, 0).getDate();
    return `${yearMonth}-${lastDay}`;
};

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
    const { addToast } = useToasts();
    const { addAlert } = useAlerts();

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
        addToast(header, "Placement successfully added!");
    }

    /** 
     * Helper function to submit new placement - with guard against assigning a person to more than one desk at once
     * @param event Created event when the submit button is clicked 
     */
    async function submitNewPlacement(event: React.SubmitEvent): Promise<void> {
        event.preventDefault();
        const token = localStorage.getItem('token');
        if (!token) {
            addAlert("OBS!", `You are not logged in`);
            return;
        };
        //console.log(placement.validFrom, placement.validTo);
        if (placement.validTo !== null && placement.validFrom > placement.validTo) {
            addAlert(header, "The valid from date cannot be later than the valid to date");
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
                console.log(data.error);
                addAlert(header, data.error);
                return;
            }
            success();

        } catch (error) {
            console.log("Error adding placement to database");
        } finally {
            console.log("submitNewPlacement triggered");
        }
    }

    /** 
     * Helper function to handle input change in the dates input fields 
     * @param event Created event when a date is inputted in the form
     */
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {

        const { name, value } = event.target;

        if (name === "validFrom") {
            setPlacement({ ...placement, validFrom: value === '' ? '' : value + "-01" });
        }
        else if (name === "validTo") {
            const newValidTo = value === '' ? null : getLastDateOfMonth(value);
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
        } else if (actionMeta.action === 'clear') {
            if (actionMeta.name === "Person") {
                setPlacement({ ...placement, personId: '' });
            }
            else if (actionMeta.name === "Desk") {
                setPlacement({ ...placement, deskId: '' });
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

                <GenericFormGroup label="Valid from:" required className="mb-3">
                    <Form.Control type="month" name="validFrom" required={true} onChange={handleInputChange} />
                </GenericFormGroup>

                <GenericFormGroup label="Valid to:" className="mb-3">
                    <Form.Control type="month" name="validTo" onChange={handleInputChange} />
                </GenericFormGroup>

                <FormActions submitText="Add" submitVariant="add" onCancel={handleClose} disableSubmit={!placement.deskId || !placement.personId || !placement.validFrom} />

            </Form>
        </GenericOffCanvas>
    )
}
