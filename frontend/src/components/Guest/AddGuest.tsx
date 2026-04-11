import type { Person } from "@Shared/Person";
import { useState } from "react";
import { Button, Form, Offcanvas, OffcanvasBody, OffcanvasHeader, OffcanvasTitle } from "react-bootstrap";

type AddGuestProps = {
    show: boolean;
    onHide: () => void;
    onPlacementAdded: () => void;
}

const emptyGuest = { id: -1, fullname: "", email: "", startdate: "", enddate: undefined};

/**
 * AddGuest form component - used to add a new guest
 * @param props {@link AddGuestProps} 
 * @returns AddGuest component
 */
export function AddGuest(props: AddGuestProps) {
    // States
    const [guest, setGuest] = useState<Person>(emptyGuest);

    
    /** Helper function that defines behavior of form-component when a new guest is successfully added */ 
    function success() {
        setGuest(emptyGuest);
        // hides the form
        props.onHide();
        // increments page version --> triggers rerendering of People table
        props.onPlacementAdded();
        // Gives user information that placement was successfully added
        alert("New guest added");
    }

    async function submitNewGuest(event: React.SubmitEvent): Promise<void> {
        event.preventDefault();
           try {
            const token = localStorage.getItem('token')
            if(!token) {
                alert(`You are not logged in`);
                return; 
            }
            const res = await fetch(`${import.meta.env.VITE_API_URL}/guests/`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(guest)
                }
            );
            if(res.status === 401){
                const data = await res.json();
                alert(`YOU ARE NOT LOGGED IN: ${data.message}`)
                return;
            }
            if (!res.ok) {
                const data = await res.json();
                alert(data.error.message);
                return;
            }
            success();
        } catch (error) {
            console.log("Error adding guest to the database: ", error);
        }       
    }

    /** 
     * Helper function to handle input change in the dates input fields 
     * @param event Created event when a date is inputted in the form
     */
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        let guestCopy = guest;
        const name = event.target.name;
        const value = event.target.value;
        if (name === "enddate") {
            guestCopy.enddate = value === undefined ? undefined : value;
        }
        else if (name === "startdate") {
            // OBS value === null or '' ?? 
            guestCopy.startdate = value ;
        } 
        else if (name === "fullname"){
            guestCopy.fullname = value ;
        }
        else if (name === "email"){
            guestCopy.email = value ;
        }
        setGuest(guestCopy);
        console.log(guest);
    }

    /**
     * Handles closing the form without submitting
     */ 
    function handleClose() {
        props.onHide();
        setGuest(emptyGuest);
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
                    Add new guest
                </OffcanvasTitle>
            </OffcanvasHeader>

            <OffcanvasBody>
                <Form onSubmit={submitNewGuest}>
                    <Form.Group className="mb-3">
                        <Form.Label> Full name:<span className="text-danger">*</span>  </Form.Label>
                        <div>
                            <input name="fullname" required={true} onChange={handleInputChange}/>
                        </div>
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicEmail">
                        <Form.Label>Email address:<span className="text-danger">*</span>  </Form.Label>
                        <Form.Control type="email" name="email" onChange={handleInputChange}/>
                    </Form.Group>

                    <div id="dates">
                        <Form.Group className="mb-3">
                            <Form.Label> Start date:<span className="text-danger">*</span> </Form.Label> <br />
                            <input type="date" name="startdate" required={true} onChange={handleInputChange} />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label> End date: </Form.Label><br />
                            <input type="date" name="enddate" onChange={handleInputChange} />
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