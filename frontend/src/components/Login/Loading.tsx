import { Spinner } from "react-bootstrap";

export function Loading() {
    return (
        <Spinner animation="border" role="status" variant="success">
            <span className="visually-hidden">Loading...</span>
        </Spinner>
    )
}