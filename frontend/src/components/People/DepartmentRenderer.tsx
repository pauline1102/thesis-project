import type { CustomCellRendererProps } from "ag-grid-react";
import { FcCheckmark } from "react-icons/fc";

/** Transforms the boolean value in department head column to a checkmark-icon */ 
export default (props: CustomCellRendererProps) => {
    return (props.value) ? (
        <span>
            <FcCheckmark/>
        </span>
    ) : undefined;
}; 