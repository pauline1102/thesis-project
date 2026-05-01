export type SearchBarProps = {
    inputHandler: React.ChangeEventHandler<HTMLInputElement>, 
    onFocus?: React.FocusEventHandler<HTMLInputElement>,
    id: string
}