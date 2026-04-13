import { useEffect, useState } from "react";
import Select, { type ActionMeta, type SingleValue } from 'react-select';
import type { PlacementOption } from "src/types/PlacementOption";
import type { Person } from "@Shared/Person";
import { Button, Form, Offcanvas, OffcanvasBody, OffcanvasHeader, OffcanvasTitle } from "react-bootstrap";
import '../../styles/Placement.css';

type DeletePlaceholderProps = {
    show: boolean;
    onHide: () => void;
    onPlaceholderDeleted: () => void;
    refreshKey: number;
}

const emptyPlaceholder: Person = { id: -1, fullname: "" };

/**
 * DeletePlaceholder form component - used to delete a placeholder
 * @param props {@link DeletePlaceholderProps} 
 * @returns DeletePlaceholder component
 */
export function DeletePlaceholder(props: DeletePlaceholderProps) {
    // States
    // Placeholder's personId
    const [placeholder, setPlaceholder] = useState<Person>(emptyPlaceholder);
    // Configuration for Select element - whether it's clearable or not
    const [isClearable] = useState(true);
    // Configuration for Select element - whether it's searchable or not
    const [isSearchable] = useState(true);
    // The list of people to choose from in the People-Select component
    const [placeholderOptions, setPlaceholderOptions] = useState<PlacementOption[]>();

    // Fetch list of placeholders from the backend
    const getPeople = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/placeholders/`);
            if (!res.ok) {
                throw new Error('Failed to load placeholders from backend');
            }
            const data = await res.json();
            const options = data.map((p: Person) => ({ value: String(p.id), label: p.fullname }))
            setPlaceholderOptions(options);
        } catch (err: any) {
            console.log("Error")
        }
    };
    useEffect(() => {
        getPeople();
    }, [props.refreshKey]);

    /** Helper function that defines behavior of form-component when placeholder is successfully deleted */
    function success() {
        // Resets the placeholder
        setPlaceholder(emptyPlaceholder);
        // Hides the form
        props.onHide();
        // Increments placements version --> triggers rerendering of Desks table
        props.onPlaceholderDeleted();
        // Alerts user that the placement was successfully updated
        alert("Placeholder deleted");
    }

    /**
     * Tries to delete the chosen placeholder 
     * @param event Created event when the submit button is clicked
     */
    async function submitDeletion(event: React.SubmitEvent): Promise<void> {
        event.preventDefault();
        const approved = window.confirm(`Delete placeholder "${placeholder.fullname}" and all its placements`);

        if (approved) {
            try {
                const res = await fetch(`${import.meta.env.VITE_API_URL}/placeholders/${placeholder.id}`,
                    {
                        method: 'DELETE',
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    }
                );
                if (!res.ok) {
                    const data = await res.json();
                    if (res.status === 404) {
                        alert("Couldn't find the chosen placeholder, please refresh the page and try again");
                    } else {
                        alert(data.error ?? "Failed to delete placeholder");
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
    const handleSelectChange = (inputValue: SingleValue<PlacementOption>, actionMeta: ActionMeta<PlacementOption>) => {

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
        <Offcanvas
            show={props.show}
            onHide={props.onHide}
            placement="end"
            backdrop={false}
            scroll={false}
        >
            <OffcanvasHeader>
                <OffcanvasTitle>
                    Delete a placeholder
                </OffcanvasTitle>
            </OffcanvasHeader>

            <OffcanvasBody>
                <Form onSubmit={submitDeletion}>
                    <Form.Group className="mb-3">
                        <Form.Label> Placeholder to delete:<span className="text-danger">*</span> </Form.Label>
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