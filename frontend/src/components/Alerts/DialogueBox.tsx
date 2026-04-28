import { Button, Modal } from "react-bootstrap";
import '../../styles/Buttons.css';

type DialogueBoxProps = {
    show: boolean;
    onHide: () => void;
    onSubmit: () => void;
    title: string;
    message: string
}

export function DialogueBox(props: DialogueBoxProps) {
    return (
        <Modal show={props.show} onHide={props.onHide}>
                <Modal.Header closeButton>
                    <Modal.Title>{props.title}</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <p>{props.message}</p>
                </Modal.Body>

                <Modal.Footer> 
                    <Button variant="delete" onClick={props.onSubmit}> Delete</Button>
                    <Button variant="secondary" onClick={props.onHide}> Cancel</Button>
                </Modal.Footer>
        </Modal>
    );
}