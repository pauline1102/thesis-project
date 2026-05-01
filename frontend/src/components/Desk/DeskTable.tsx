import {
    type CellClickedEvent,
    type ColDef,
    type ITooltipParams
} from 'ag-grid-community';
import { AllCommunityModule } from 'ag-grid-community';
import { AgGridProvider, AgGridReact } from 'ag-grid-react';
import {
    useCallback,
    useEffect, useMemo, useRef, useState
} from "react";
import {
    TextEditorModule,
    TooltipModule,
} from "ag-grid-community";
import { EmployeeInfoCard } from './EmployeeInfoCard';
import type { TableProps } from '../../types/TableProps';
import type { DeskInfo } from '@Shared/DeskInfo';
import type { PlacResponse } from '../../types/IPlacResponse';
import type { PlacementInfo } from '../../types/IPlacementInfo';
import type { IRow } from '../../types/IRow';
import type { Placement } from '@Shared/Placement';
import { ITUTheme } from '../../styles/TableTheme';
import { SpaceInfoCard } from './SpaceInfoCard';
import { FaSearch } from 'react-icons/fa';
import '../../styles/SearchBar.css';
import SearchBar from './SearchBar';

// Configuration for AG Grid
const modules = [AllCommunityModule, TextEditorModule, TooltipModule];
const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// helper functions to format date objects
function formatMonth(date: Date): string {
    return date.toISOString().slice(0, 10);
}

function formatDate(date: Date) {
    return `01 ${month[date.getMonth()]} ${date.getFullYear()}`;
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
    });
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
        const row: PlacementInfo = {
            id: id
        };
        months.forEach(date => {
            const dateKey = formatMonth(date);
            row[dateKey] = personSelector(date, placs);
        })
        irow.push(row);
    }
    return irow;
}

/**
 * The Desk Table containing desks and placements for each of the desks
 * @param param0 the "version number" of the table
 * @returns Desk Table (JSX.Element)
 */
export function DesksTable({ refreshKey, viewMonths }: TableProps) {
    const gridRef = useRef<AgGridReact>(null);

    // change suggestion
    // 1. Keep track of our raw data separately
    const [desks, setDesks] = useState<DeskInfo[]>([]);
    const [placements, setPlacements] = useState<PlacResponse[]>([]);

    const [showOverlay, setShowOverlay] = useState<boolean>(false);
    const [selectedEmployee, setSelectedEmployee] = useState<string | null>();

    const colDefs = useMemo<ColDef<IRow>[]>(() => {
        const staticCols: ColDef<IRow>[] = [
            {
                field: 'id', headerName: 'Desk', pinned: 'left', flex: 0,
                // This tells AG Grid to calculate width based on content
                initialWidth: 100,
                suppressSizeToFit: true,
                filter: true,
                filterParams: {
                    maxNumConditions: 1,
                    filterOptions: ['contains'],
                    buttons: ['reset']
                },
                getQuickFilterText: () => { return ''; }
            },
            {
                field: 'space', headerName: 'Space', pinned: 'left', flex: 0,
                // This tells AG Grid to calculate width based on content
                initialWidth: 100,
                suppressSizeToFit: true,
                filter: true,
                filterParams: {
                    maxNumConditions: 1,
                    filterOptions: ['contains'],
                    buttons: ['reset']
                },
                tooltipComponent: SpaceInfoCard,
                tooltipValueGetter: (p: ITooltipParams) => p.value,
                getQuickFilterText: () => { return ''; }
            },
            {
                field: 'dep',
                headerName: 'Department',
                pinned: 'left',
                filter: true,
                filterParams: {
                    maxNumConditions: 1,
                    filterOptions: ['contains'],
                    buttons: ['reset']
                },
                getQuickFilterText: () => { return ''; }
            }
        ];

        const monthCols: ColDef<IRow>[] = viewMonths!.map((date: Date) => ({
            field: formatMonth(date),
            headerName: formatDate(date),
            enableCellChangeFlash: true,
            filter: true,
            filterParams: {
                maxNumConditions: 1,
                filterOptions: ['contains'],
                buttons: ['reset']
            }
        }));
        return [...staticCols, ...monthCols];
    }, [viewMonths]);


    // 2. Fetch static desks once
    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/desks/deskinfo/`).then(r => r.json()).then(setDesks);
    }, []); // empty dependency array

    // 3. Fetch Placements when months change
    useEffect(() => {
        // format from and to dates for query
        const from = formatMonth(viewMonths![0]);
        const to = formatMonth(viewMonths![viewMonths!.length - 1]);
        fetch(`${import.meta.env.VITE_API_URL}/placements/range?validFrom=${from}&validTo=${to}`)
            .then(r => r.json())
            .then(setPlacements);
    }, [viewMonths, refreshKey]);

    // 4. Start merging: Use useMemo to combine them
    const rowData = useMemo(() => {
        if (desks.length === 0) return [];

        // pre-calculate the packed placement data
        const packedRows = packPlacementData(placements, viewMonths!);

        return desks.map(desk => ({
            id: desk.id,
            space: desk.spaceId,
            dep: desk.department,
            ...packedRows.find(p => p.id === desk.id)
        }));
    }, [desks, placements, viewMonths]);

    // used when clicking a cell (with person data)
    function showEmployeeCard(e: CellClickedEvent) {
        console.log(e.colDef.field);
        if (e.value !== '') {
            setSelectedEmployee(e.value);
            setShowOverlay(true);

        }
    }
    // hides employee card
    function onHideEmpCard() {
        setShowOverlay(false);
        setSelectedEmployee('');

    }

    const onFilterTextBoxChanged = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            gridRef.current?.api.setGridOption(
                "quickFilterText",
                e.target.value
            );
        },
        []
    );
    return (
        <>
            <AgGridProvider modules={modules}>
                <div style={{ width: '100%', height: '100%' }}>
                    <div className="search-bar-wrapper" style={{ display: 'flex', flexDirection: 'row', paddingBottom: '1vh', paddingRight: '2px' }}>
                        <div style={{ maxWidth: '200px', marginLeft: "auto" }}>
                            <SearchBar inputHandler={onFilterTextBoxChanged} id={"filter-text-box"}/>
                        </div>
                    </div>
                    <AgGridReact
                        domLayout="normal"
                        ref={gridRef}
                        rowData={rowData}
                        columnDefs={colDefs}
                        tooltipShowDelay={500}
                        theme={ITUTheme}
                        suppressDragLeaveHidesColumns={true}
                        onCellClicked={(e) => {
                            (e.colDef.field !== 'space' && e.colDef.field !== 'dep' && e.colDef.field !== 'id') ? showEmployeeCard(e) : null
                        }}
                    />
                    {selectedEmployee &&
                        <EmployeeInfoCard
                            employeeId={selectedEmployee}
                            show={showOverlay}
                            onHide={() => onHideEmpCard()}
                            size='sm'
                        />
                    }
                </div>
            </AgGridProvider >
        </>
    );
};