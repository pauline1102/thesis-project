import { FormGroup, FormLabel } from "react-bootstrap";

type FormGroupProps = {
    label: string;
    required?: boolean;
    className?: string;
    controlId?: string;
    children: React.ReactNode;
}

export function GenericFormGroup(props: FormGroupProps){
    return (
        <FormGroup className={props.className} controlId={props.controlId}>
            <FormLabel> 
                {props.label} 
                {props.required && <span className="text-danger">*</span>}
            </FormLabel>
            {props.children}
        </FormGroup>
    )
}