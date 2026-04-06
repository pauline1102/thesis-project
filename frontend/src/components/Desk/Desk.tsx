import type {
    ColDef,
    ITooltipParams
} from 'ag-grid-community';
import { AllCommunityModule } from 'ag-grid-community';
import { AgGridProvider, AgGridReact } from 'ag-grid-react';
import {
    useEffect, useMemo, useRef, useState
} from "react";
import {
    TextEditorModule,
    TooltipModule,
} from "ag-grid-community";
import { EmployeeInfoCard } from './EmployeeInfoCard';
import type { DeskTableProps } from '../../types/DeskTableProps';
import type { DeskInfo } from '../../../../Shared/DeskInfo';
import type { PlacResponse } from '../../types/IPlacResponse';
import type { PlacementInfo } from '../../types/IPlacementInfo';
import type { IRow } from '../../types/IRow';
import type { Placement } from '@Shared/Placement';

// Configuration for AG Grid
const modules = [AllCommunityModule, TextEditorModule, TooltipModule];

function formatMonth(date: Date): string{
    return date.toISOString().slice(0, 10);
}
/**
 * Checks whether a placement is valid in the given time period
 * @param validFrom Placement's validFrom date
 * @param validTo Placement's validTo date
 * @param date The 'time period' of which the placement is checked
 * @returns true, if placement is valid on this date
 */
function isValid(validFrom: string, validTo: string | null, date: Date): boolean {
    const from = new Date(validFrom);
    if (validTo === null) {
        return date >= from
    } else {
        const to = new Date(validTo);
        return (from <= date && date <= to)
    }
}

/**
 * Finds the person associated with a valid placement
 * @param date The date to check placement validity against 
 * @param placement The list of placements
 * @returns the id of the person associated to the valid placement
 */
function personSelector(date: Date, placement: Placement[]): string {
    let res = "";
    placement.forEach(plac => {
        if (isValid(plac.validFrom, plac.validTo, date)) {
            res = plac.personId;
        }
    })
    return res;
}

/**
 * Converts the query data to match the format of the placement information
 * @param placements the query data of desks and placements 
 * @param months the months to be displayed
 * @returns placement information to be displayed in the Desk table
 */
function packPlacementData(placements: PlacResponse[], months: Date[]): PlacementInfo[] {
    const map = new Map<string, Placement[]>();
    const irow: PlacementInfo[] = [];
    placements.forEach(p => {
        const pl: Placement = {
            personId: p.person,
            validFrom: p.validfrom,
            validTo: p.validto
        }
        const key = p.id;
        if (!map.has(key)) {
            map.set(key, []);  
        }
        map.get(key)!.push(pl);
    });

    for (const [id, placs] of map.entries()) {
        const row:PlacementInfo = {
            id: id
        };
        months.forEach(date => {
            const dateKey = formatMonth(date)
            row[dateKey] = personSelector(date, placs);
        })
        irow.push(row);
    }
    return irow;
}


/**
 * Adds months to the current date
 * @param date "Today's date"
 * @param months Number of months to add to the current one
 * @returns A new date based on the number of months added to today's date
 */
function addMonthsToDate(date: Date, months: number) {
    let new_date = new Date(date);
    new_date.setMonth(new_date.getMonth() + months);
    return new_date;
}

/**
 * Subtracts months to the current date
 * @param date "Today's date"
 * @param months Number of months to subtract from the current one
 * @returns A new date based on the number of months subtracted from today's date
 */
function subtractMonthsToDate(date: Date, months: number) {
    let new_date = new Date(date);
    new_date.setMonth(new_date.getMonth() - months);
    return new_date;
}

/**
 * Produces a list of dates to view in the Desk table
 * @param date Today's date
 * @param back THe number of months to go back
 * @param forward The number of months to look forward
 * @returns A list of dates one month apart
 */
function getMonthRange(date: Date, back: number, forward: number): Date[] {
    const months: Date[] = [];
    for (let i = -back; i <= forward; i++) {
        months.push(addMonthsToDate(date, i));
    }
    return months;
}

/**
 * The Desk Table containing desks and placements for each of the desks
 * @param param0 the "version number" of the table
 * @returns Desk Table (JSX.Element)
 */
export function DesksTable({refreshKey, viewMonths}: DeskTableProps) {
    const deskDataRef = useRef<IRow[]>([]);
    const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const [rowData, setRowData] = useState<IRow[]>([]);
    //const [currentDate] = useState(new Date(new Date().setDate(1)));
   /*  const [backCount, setBackCount] = useState(2);
    const [forwardCount, setForwardCount] = useState(5);
    const [months, setMonths] = useState(getMonthRange(currentDate, backCount, forwardCount)); */
    const gridRef = useRef<AgGridReact>(null);

  

    const hoverColumns = viewMonths.map(date => formatMonth(date))
    /* 
    [
        "date1",
        "date2",
        "date3",
        "date4",
        "date5",
        "date6",
        "date7",
        "date8"
    ] */;
    const nonHoverColumns = [
        "id",
        "space",
        "dep"
    ];
    const allColumns = [
        "id",
        "space",
        "dep"
    ].concat(hoverColumns);

    const columNamesMap = new Map<string, string>();
    columNamesMap.set("id", "Desk");
    columNamesMap.set("dep", "Department");
    columNamesMap.set("space", "Space");


    function formatDate(date: Date) {
        return `01 ${month[date.getMonth()]} ${date.getFullYear()}`;
    }

  /*   const columnDefs: ColDef<IRow>[] = allColumns.map((col, index) => (
        {
            field: col as keyof IRow,
            headerName: (!nonHoverColumns.includes(col)) ? formatDate(months[index - 3]) : columNamesMap.get(col),
            pinned: (nonHoverColumns.includes(col)) ? "left" : undefined,
            enableCellChangeFlash: true,
            tooltipValueGetter: (p: ITooltipParams) => p.value,
            tooltipComponent: (hoverColumns.includes(col) ? EmployeeInfoCard : undefined)
        })); */

    const colDefs = useMemo<ColDef<IRow>[]>(()=> {
        const staticCols: ColDef<IRow>[] = [
            { field: 'id', headerName: 'Desk', pinned: 'left', flex: 0, 
        // This tells AG Grid to calculate width based on content
        initialWidth: 80, 
        suppressSizeToFit: true},
            { field: 'space', headerName: 'Space', pinned: 'left', flex: 0, 
        // This tells AG Grid to calculate width based on content
        initialWidth: 80, 
        suppressSizeToFit: true },
            { field: 'dep', headerName: 'Department', pinned: 'left' }
        ];
        
        const monthCols: ColDef<IRow>[] = viewMonths.map((date:Date) => ({
            field: formatMonth(date),
            headerName: formatDate(date),
            enableCellChangeFlash: true,
            tooltipComponent: EmployeeInfoCard,
            tooltipValueGetter: (p: ITooltipParams) => p.value,

        }));
        return [...staticCols, ...monthCols];
       /*  allColumns.map((col, index) => (
        {
            field: String(col),
            headerName: (!nonHoverColumns.includes(col)) ? formatDate(viewMonths[index - 3]) : columNamesMap.get(col),
            pinned: (nonHoverColumns.includes(col)) ? "left" : undefined,
            enableCellChangeFlash: true,
            tooltipValueGetter: (p: ITooltipParams) => p.value,
            tooltipComponent: (hoverColumns.includes(col) ? EmployeeInfoCard : undefined)
        })); */
    }, [viewMonths]) ;
    /* const colDefs = useState<ColDef<IRow>[]>(
        columnDefs
    ); */
    // set start and end date state

    const from = formatMonth(viewMonths[0]);
    
    const to = formatMonth(viewMonths[viewMonths.length-1]);

    
    useEffect(() => {
        console.log(viewMonths); 
        const fetchAll = async () => {
            try {
                console.log("fetchAll started");
                const [desks, placements] = await Promise.all([
                    fetch('http://localhost:3000/desks/deskinfo/').then(r => r.json()),
                    fetch(`http://localhost:3000/placements/range?validFrom=${from}&validTo=${to}`).then(r => r.json())
                ]);
                const mappedDesks = desks.map((desk: DeskInfo) => ({
                    id: desk.id,
                    space: desk.spaceId,      
                    dep: desk.department,     
                }));

                deskDataRef.current = mappedDesks;
                const packedRows = packPlacementData(placements, viewMonths);
                console.log("fetched desks:", desks);
                console.log("fetched placements:", placements);
                const merged = deskDataRef.current.map(desk => ({
                    ...desk,
                    ...packedRows.find(p => p.id === desk.id)
                }));

                setRowData(merged);
            } catch (err) {
                console.error("fetchAll error:", err);
            }
        };
        fetchAll();
    }, [refreshKey]);

    return (
        <>
            <AgGridProvider modules={modules}>
                <div style={{ width: '100%', height: '100%' }}>
                    <AgGridReact domLayout="normal"
                        rowData={rowData}
                        columnDefs={colDefs}
                        tooltipShowDelay={500}
                    />
                </div>
            </AgGridProvider>
        </>
    )

}
