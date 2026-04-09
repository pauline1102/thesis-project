import { Button, FormGroup } from "react-bootstrap";

type FormActionProps = {
    submitText: string;
    onCancel: () => void;
}

export function FormActions(props: FormActionProps) {
    return (
        <FormGroup className="mb-3" id="formButtons">
            <Button className="formButton" type="submit"> {props.submitText} </Button>
            <Button className="formButton" onClick={props.onCancel}> Cancel </Button>
        </FormGroup>
    )
}