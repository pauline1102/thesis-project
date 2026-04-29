import type { CustomCellRendererProps } from "ag-grid-react";

/**
 * Component to render a portrait based on employee portrait url in a table cell 
 */
export default (props: CustomCellRendererProps) => {
    const baseImageUrl = `${import.meta.env.VITE_API_URL}/portraits/`;
   
    return (
        (props.value) ? (
            <span>
                <img className="portraitTable" src={baseImageUrl+props.value} alt="Employee portrait" />
            </span>
        ) : undefined
    );
}; 