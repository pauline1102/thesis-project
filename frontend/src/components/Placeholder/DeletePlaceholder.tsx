import { useState } from "react";
import Select, { type ActionMeta, type SingleValue } from 'react-select';
import type { SelectOption } from "../../types/SelectOption";
import type { Person } from "@Shared/Person";
import { Form } from "react-bootstrap";
import '../../styles/Placement.css';
import '../../styles/Buttons.css';
import type { OffCanvasProps } from "../../types/OffCanvasProps";
import { GenericOffCanvas } from "../SidebarForm/OffCanvas";
import { GenericFormGroup } from "../SidebarForm/FormGroup";
import { FormActions } from "../SidebarForm/FormActions";
import { useSelectOptions } from "../SidebarForm/useSelectOptions";
import { useAlerts } from "../Alerts/AlertContext";
import { useToasts } from "../Alerts/ToastContext";


const emptyPlaceholder: Person = { id: -1, fullname: "" };
const header = "Delete placeholder:";

/**
 * DeletePlaceholder form component - used to delete a placeholder
 * @param props {@link DeletePlaceholderProps} 
 * @returns DeletePlaceholder component
 */
export function DeletePlaceholder(props: OffCanvasProps) {
    // States
    // Placeholder's personId
    const [placeholder, setPlaceholder] = useState<Person>(emptyPlaceholder);
    // Configuration for Select element - whether it's clearable or not
    const [isClearable] = useState(true);
    // Configuration for Select element - whether it's searchable or not
    const [isSearchable] = useState(true);

    const { addToast } = useToasts();
    const { addAlert } = useAlerts();

    const placeholderOptions = useSelectOptions<Person>(
        '/placeholders/',
        (p) => ({
            value: String(p.id),
            label: p.fullname,
        }),
        props.refreshKey
    );

    /** Helper function that defines behavior of form-component when placeholder is successfully deleted */
    function success() {
        // Resets the placeholder
        setPlaceholder(emptyPlaceholder);
        // Hides the form
        props.onHide();
        // Increments placements version --> triggers rerendering of Desks table
        props.onNewVersion();
        // Alerts user that the placement was successfully updated
        addToast(header, "Placeholder successfully deleted!");
    }

    /**
     * Tries to delete the chosen placeholder 
     * @param event Created event when the submit button is clicked
     */
    async function submitDeletion(event: React.SubmitEvent): Promise<void> {
        event.preventDefault();
        const token = localStorage.getItem('token');
        if (!token) {
            addAlert("OBS!", "You are not logged in")
            return;
        };
        const approved = window.confirm(`Delete placeholder "${placeholder.fullname}" and all its placements`);

        if (approved) {
            try {
                const res = await fetch(`${import.meta.env.VITE_API_URL}/placeholders/${placeholder.id}`,
                    {
                        method: 'DELETE',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}`
                        }
                    }
                );
                if (!res.ok) {
                    const data = await res.json();
                    if (res.status === 404) {
                        addAlert(header, "Couldn't find the chosen placeholder, please refresh the page and try again!");
                    } else {
                        addAlert(header, data.error ?? "Failed to delete placeholder!");
                    }
                    return;
                }
                success();
            } catch (error) {
                console.log("Error deleting placeholder");
            } finally {
                console.log("DeletePlaceholder triggered");
            }
        }
        return;
    }

    /** 
    * Helper function to handle select input change the form
    * @param event Created event when an option is selected or cleared
    */
    const handleSelectChange = (inputValue: SingleValue<SelectOption>, actionMeta: ActionMeta<SelectOption>) => {

        // Handles if an option is selected
        if (actionMeta.action === 'select-option') {
            if (actionMeta.name === "Placeholder") {
                const id = Number(inputValue!.value);
                setPlaceholder({ id: id, fullname: inputValue!.label });
            }
        }
    }

    /**
     * Handles closing the form without submitting
     */
    function handleClose() {
        props.onHide();

    }
    return (
        <GenericOffCanvas
            show={props.show}
            onHide={props.onHide}
            title={"Delete a placeholder"}
        >
            <Form onSubmit={submitDeletion}>
                <GenericFormGroup label="Placeholder to delete:" required className="mb-3">
                    <Select
                        className="basic-select"
                        classNamePrefix="select"
                        isClearable={isClearable}
                        isSearchable={isSearchable}
                        options={placeholderOptions}
                        required={true}
                        name="Placeholder"
                        onChange={handleSelectChange}
                    />
                </GenericFormGroup>
                <FormActions submitText="Delete" submitVariant="delete" onCancel={handleClose} disableSubmit={!placeholder}/>
            </Form>
        </GenericOffCanvas>
    )
}