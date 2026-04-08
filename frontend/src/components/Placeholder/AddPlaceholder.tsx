import type { Person } from "@Shared/Person";
import { useState } from "react";
import { Button, Form, Offcanvas, OffcanvasBody, OffcanvasHeader, OffcanvasTitle } from "react-bootstrap";

type AddPlaceholderProps = {
    show: boolean;
    onHide: () => void;
    onPlaceholderAdded: () => void;
}

const emptyPlaceholder = { id: -1, fullname: ""};

/**
 * AddPlaceholder form component - used to add a new placeholder
 * @param props {@link AddPlaceholderProps} 
 * @returns AddPlaceholder component
 */
export function AddPlaceholder(props: AddPlaceholderProps) {
    // States
    const [placeholder, setPlaceholder] = useState<Person>(emptyPlaceholder);

    
    /** Helper function that defines behavior of form-component when a new placeholder is successfully added */ 
    function success() {
        setPlaceholder(emptyPlaceholder);
        // hides the form
        props.onHide();
        // increments page version --> triggers rerendering of People table
        props.onPlaceholderAdded();
        // Gives user information that placeholder was successfully added
        alert("New placeholder added");
    }

    async function submitNewPlaceholder(event: React.SubmitEvent): Promise<void> {
        event.preventDefault();
           try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/placeholders/`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(placeholder)
                }
            );
            if (!res.ok) {
                const data = await res.json();
                alert(data.error);
                return;
            }
            success();
        } catch (error) {
            console.log("Error adding placeholder to the database: ", error);
        }       
    }

    /** 
     * Helper function to handle input change in input fields 
     * @param event Created event when something is inputted in the form
     */
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        //let placeholderCopy = placeholder;
        const name = event.target.name;
        const value = event.target.value;
        if (name === "fullname"){
            setPlaceholder({...placeholder, fullname: value});
        }
        console.log(placeholder);
    }

    /**
     * Handles closing the form without submitting
     */ 
    function handleClose() {
        props.onHide();
        setPlaceholder(emptyPlaceholder);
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
                    Add new placeholder
                </OffcanvasTitle>
            </OffcanvasHeader>

            <OffcanvasBody>
                <Form onSubmit={submitNewPlaceholder}>
                    <Form.Group className="mb-3">
                        <Form.Label> Full name or alias:<span className="text-danger">*</span>  </Form.Label>
                        <div>
                            <input name="fullname" required={true} onChange={handleInputChange}/>
                        </div>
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