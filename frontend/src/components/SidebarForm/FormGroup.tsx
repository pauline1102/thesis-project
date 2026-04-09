import { FormGroup, FormLabel } from "react-bootstrap";

type FormGroupProps = {
    label: string;
    required?: boolean;
    children: React.ReactNode;
    className?: string;
}

export function GenericFormGroup(props: FormGroupProps){
    return (
        <FormGroup className={props.className}>
            <FormLabel> 
                {props.label} 
                {props.required && <span className="text-danger">*</span>}
            </FormLabel>
        </FormGroup>
    )
}