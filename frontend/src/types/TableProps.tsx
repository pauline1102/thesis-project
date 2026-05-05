import type { AgGridReact } from "ag-grid-react";

export type TableProps = {
    refreshKey: number;
    viewMonths?: Date[];
    gridRef?: React.RefObject<AgGridReact<any> | null>;
};