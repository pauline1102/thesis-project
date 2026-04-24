export type DisplayPlacementProps = {
    //placement: {
        deskId: string,
        validFrom?: string,
        validTo?: string
    //}

    // visible?: boolean
}
export function DisplayPlacement(props: DisplayPlacementProps) {
    const pl = props; 
    return (
        <div>
            <h6>Current placement</h6>
            <p>Desk: {pl.deskId}</p>
            <p>Valid from: {pl.validFrom}</p>
            <p><strong>Valid to: {pl.validTo === null ?
                'No date' : pl.validTo}</strong></p>
        </div>
    )
}
