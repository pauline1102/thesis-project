
// This function is to be used for setting the appropriate attribute of a state 
// Used in the input forms when a attribute is passed by the user via a form input
export function inputChangeHandler (
    setter: React.Dispatch<React.SetStateAction<any>>,
    event: React.ChangeEvent<HTMLInputElement>
) {
    const { name, value } = event.target;

    setter((prev: any) => ({
        ...prev, 
        [name]: value
    }))
}