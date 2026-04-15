import { Button, FormGroup } from "react-bootstrap";

type FormActionProps = {
    submitText: string;
    onCancel: () => void;

    submitVariant: string;
}

export function FormActions(props: FormActionProps) {
    return (
        <FormGroup className="mb-3" id="formButtons">
            <Button className="formButton" variant={props.submitVariant} type="submit"> {props.submitText} </Button>
            <Button className="formButton" variant="secondary" onClick={props.onCancel}> Cancel </Button>
        </FormGroup>
    )
}