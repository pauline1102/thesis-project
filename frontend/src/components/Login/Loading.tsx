import { Spinner } from "react-bootstrap";
import '../../styles/Home.css';

export function Loading() {
    return (
        <Spinner animation="border" role="status" variant="success" className="spinner-loading">
            <span className="visually-hidden">Loading...</span>
        </Spinner>
    )
}