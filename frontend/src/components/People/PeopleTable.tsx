import type { ColDef, ITooltipParams } from 'ag-grid-community';
import { AllCommunityModule } from 'ag-grid-community';
import { AgGridProvider, AgGridReact } from 'ag-grid-react';
import { useEffect, useState } from "react";
import { TextEditorModule, TooltipModule } from "ag-grid-community";
import type { Person } from '@Shared/Person';
import DepartmentRenderer from './DepartmentRenderer';
import PortraitRenderer from './PortraitRenderer';
import type { TableProps } from '../../types/TableProps';
import '../../styles/People.css';
import { PortraitTooltip } from './PortraitTooltip';
import { ITUTheme } from '../../styles/TableTheme';
import { formatFullDate } from '@Shared/functions/formatDate';

// Configuration for AG Grid
const modules = [AllCommunityModule, TextEditorModule, TooltipModule];

// Map of column ids and their header name
const createColumnMap = () => {
    const columns = new Map<string, string>();
    columns.set("fullname", "Full name");
    columns.set("ituusername", "ITU Username");
    columns.set("hoursperweek", "Hours/Week");
    columns.set("startdate", "Start Date");
    columns.set("enddate", "End Date");
    columns.set("departmenthead", "Department Head");
    columns.set("departmentid", "Department");
    columns.set("email", "Email");
    columns.set("persontype", "Type");
    return columns;
}

// List of columns of the People table
const columns = [
    "fullname",
    "ituusername",
    "hoursperweek",
    "startdate",
    "enddate",
    "departmenthead",
    "departmentid",
    "email",
    "persontype"
];

/**
 * The PeopleTable component
 * @returns A table with information about all people
 */
function PeopleTable({ refreshKey }: TableProps) {
    const [rowData, setRowData] = useState<Person[]>([]);
    const columnsMap = createColumnMap();

    // Column for displaying Employee portraits with PortraitTooltip for enlarged portrait
    const portraitColumn: ColDef<Person> = {
        field: 'portrait',
        headerName: '',
        pinned: "left",
        cellRenderer: PortraitRenderer, 
        initialWidth: 42,
        tooltipValueGetter: (p: ITooltipParams) => p.value,
        tooltipComponent: PortraitTooltip
    }
    const columnDefs: ColDef<Person>[] = columns.map((col) => ({
        field: col as keyof Person,
        filter: true,
        headerName: columnsMap.get(col),
        pinned: (col === 'fullname') ? "left" : undefined,
        cellRenderer: (col === 'departmenthead') ? DepartmentRenderer : undefined,
    }));
    const [colDefs] = useState<ColDef<Person>[]>(
        // ... notation spreads array (iterable) into individual elements
        [portraitColumn, ...columnDefs]
    );

    // Fetch list of people from backend
    const getPeople = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/persons/`);
            if (!res.ok) {
                throw new Error('Failed to load people from backend');
            }
            const people: Person[] = await res.json();
            people.map((person) => {
                if (person.persontype === "Employee") {
                    person.email = person.ituusername + "@itu.dk"
                };
                if (person.startdate) {
                    person.startdate = formatFullDate(person.startdate)
                }
                if (person.enddate) {
                    person.enddate = formatFullDate(person.enddate)
                }
            }); 
            setRowData(people);
        } catch (error) {
            console.log(error);
        }
    };
    useEffect(() => {
        getPeople();
    }, [refreshKey]);

    return (
        <>
            <AgGridProvider modules={modules}>
                <div style={{ width: '100%', height: '100%' }}>
                    <AgGridReact domLayout="normal"
                        // ref={gridRef}
                        rowData={rowData}
                        columnDefs={colDefs}
                        tooltipShowDelay={500}
                        theme={ITUTheme}
                        suppressDragLeaveHidesColumns={true}                        
                    />
                </div>
            </AgGridProvider>
        </>
    )
};

export default PeopleTable;

