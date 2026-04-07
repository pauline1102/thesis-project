import { type DeletePlacementProps } from "./Placement/DeletePlacement";
import { Button, Modal } from "react-bootstrap";

export function DialogueBox(props: DeletePlacementProps) {
    return (
        <Modal show={props.show} onHide={props.onHide}>
                <Modal.Header closeButton>
                    <Modal.Title>Confirm deletion</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <p>Are you sure you want to delete the placement?</p>
                </Modal.Body>

                <Modal.Footer> 
                    <Button variant="primary" onClick={props.onPlacementDeleted}>Delete placement</Button>
                    <Button variant="secondary" onClick={props.onHide}>Cancel</Button>
                </Modal.Footer>
        </Modal>
    );
}