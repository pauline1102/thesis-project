import { Button, FormGroup } from "react-bootstrap";

type FormActionProps = {
    submitText: string;
    onCancel: () => void;
    disableSubmit?: boolean;
}

export function FormActions(props: FormActionProps) {
    return (
        <FormGroup className="mb-3" id="formButtons">
            <Button className="formButton" variant="primary" type="submit" disabled={props.disableSubmit}> {props.submitText} </Button>
            <Button className="formButton" variant="secondary" onClick={props.onCancel}> Cancel </Button>
        </FormGroup>
    )
}