import type { ColDef, ITooltipParams } from 'ag-grid-community';
import { AllCommunityModule } from 'ag-grid-community';
import { AgGridProvider, AgGridReact } from 'ag-grid-react';
import { useEffect, useMemo, useState } from "react";
import { TextEditorModule, TooltipModule } from "ag-grid-community";
import type { Person } from '@Shared/Person';
import DepartmentRenderer from './DepartmentRenderer';
import PortraitRenderer from './PortraitRenderer';
import type { TableProps } from '../../types/TableProps';
import '../../styles/People.css';
import { PortraitTooltip } from './PortraitTooltip';
import { ITUTheme } from '../../styles/TableTheme';
import { formatFullDate } from '@Shared/functions/formatDate';
import type { PlacementInfoFP } from '@Shared/PlacementInfoFP';

// Configuration for AG Grid
const modules = [AllCommunityModule, TextEditorModule, TooltipModule];

// Map of column ids and their header name

const COLUMNS_MAP = new Map<string, string>([
    ["fullname", "Full name"],
    ["ituusername", "ITU Username"],
    ["currentDesk", "Current desk"],
    ["hoursperweek", "Hours/Week"],
    ["startdate", "Start Date"],
    ["enddate", "End Date"],
    ["departmenthead", "Department Head"],
    ["departmentid", "Department"],
    ["email", "Email"],
    ["persontype", "Type"],
]);

/**
 * The PeopleTable component
 * @returns A table with information about all people
 */
function PeopleTable({ refreshKey }: TableProps) {
    const [rowData, setRowData] = useState<Person[]>([]);
    const [placements, setPlacements] = useState<PlacementInfoFP[]>([]);


    // Fetch data
    const fetchPlacements = async () => {
        try {
            fetch(`${import.meta.env.VITE_API_URL}/placements/floorplan`).then(r => r.json()).then(setPlacements);
        } catch (error) {
            console.error("Failed to fetch placements", error);
        }
    };


    const fetchPeople = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/persons/`);
            if (!res.ok) {
                throw new Error('Failed to load people from backend');
            }
            const people: Person[] = await res.json();
            const formattedPeople = people.map((person) => ({
                ...person, 
                email: person.persontype === "Employee" ? `${person.ituusername}@itu.dk` : person.email,
                startdate: person.startdate ? formatFullDate(person.startdate) : person.startdate,
                enddate: person.enddate ? formatFullDate(person.enddate) : person.enddate,
            }));
            setRowData(formattedPeople);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchPlacements();
        fetchPeople(); 
    }, [refreshKey]);


    // Configure columns

    // Column for displaying Employee portraits with PortraitTooltip for enlarged portrait
    const portraitColumn: ColDef<Person> = {
        field: 'portrait',
        headerName: '',
        pinned: "left",
        cellRenderer: PortraitRenderer,
        initialWidth: 42,
        tooltipValueGetter: (p: ITooltipParams) => p.value,
        tooltipComponent: PortraitTooltip,
        cellRendererParams: {
            suppressMouseEventHandling: () => true,
        }
    }
    const columnDefs: ColDef<Person>[] = [...COLUMNS_MAP.keys()].map((col) => ({
        field: col as keyof Person,
        filter: true,
        filterParams: {
            maxNumConditions: 1,
            filterOptions: (col === 'startdate' || col === 'enddate' || col === 'hoursperweek') ? ['equals'] : (col === 'departmenthead') ? undefined : ['contains'],
            buttons: ['reset']
        },
        headerName: COLUMNS_MAP.get(col),
        pinned: (col === 'fullname') ? "left" : undefined,
        cellRenderer: (col === 'departmenthead') ? DepartmentRenderer : undefined,
        cellRendererParams: {
            suppressMouseEventHandling: () => true,
        }
    }));

    const [colDefs] = useState<ColDef<Person>[]>(
        // ... notation spreads array (iterable) into individual elements
        [portraitColumn, ...columnDefs]
    );

    // Merging data
    const finalRowData = useMemo(() => {
        return rowData.map(person => ({
            ...person, 
            currentDesk: placements.find(p => p.personid === person.id)?.deskid
        }));
    }, [rowData, placements]);

    return (
        <>
            <AgGridProvider modules={modules}>
                <div style={{ width: '100%', height: '100%' }}>
                    <AgGridReact domLayout="normal"
                        rowData={finalRowData}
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

