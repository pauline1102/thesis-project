import type { OffCanvasProps } from "../../types/OffCanvasProps";
import { Offcanvas, OffcanvasBody, OffcanvasHeader, OffcanvasTitle } from 'react-bootstrap';
import "../../styles/Sidebar.css";


export function GenericOffCanvas(props: Partial<OffCanvasProps>) {
    return (
        <Offcanvas 
            show={props.show}
            onHide={props.onHide}
            placement="end"
            backdrop={false}
            scroll={true}
            keyboard={false}
        > 

            <OffcanvasHeader>
                <OffcanvasTitle>
                    {props.title}
                </OffcanvasTitle>
            </OffcanvasHeader>
            
            <OffcanvasBody>
                    {props.children}
            </OffcanvasBody>

        </Offcanvas>
    )
}